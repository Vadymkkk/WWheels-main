import React, { useState } from 'react';
import { AppStep, AppState, WheelConfig, SupportedAspectRatio } from './types';
import Onboarding from './components/Onboarding';
import PhotoUpload from './components/PhotoUpload';
import WheelCatalog from './components/WheelCatalog';
import Processing from './components/Processing';
import ResultScreen from './components/ResultScreen';
import { generateVisualizedCar } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    step: AppStep.ONBOARDING,
    originalImage: null,
    processedImage: null,
    config: {
      model: null,
      customWheelImage: undefined,
      aspectRatio: '1:1'
    }
  });

  const nextStep = () => {
    setState(prev => {
      const steps = Object.values(AppStep);
      const currentIndex = steps.indexOf(prev.step);
      const nextStep = steps[currentIndex + 1] || prev.step;
      return { ...prev, step: nextStep };
    });
  };

  const calculateAspectRatio = (base64: string): Promise<SupportedAspectRatio> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const ratio = img.width / img.height;
        // Знаходимо найближче підтримуване значення
        if (ratio > 1.5) resolve("16:9");
        else if (ratio > 1.2) resolve("4:3");
        else if (ratio < 0.6) resolve("9:16");
        else if (ratio < 0.8) resolve("3:4");
        else resolve("1:1");
      };
      img.src = base64;
    });
  };

  const handleImageUpload = async (img: string) => {
    const ratio = await calculateAspectRatio(img);
    setState(prev => ({ 
      ...prev, 
      originalImage: img, 
      step: AppStep.CATALOG,
      config: { ...prev.config, aspectRatio: ratio }
    }));
  };

  const handleConfigChange = (config: WheelConfig) => {
    setState(prev => ({ ...prev, config }));
  };

  const startProcessing = async () => {
    if (!state.originalImage || !state.config.customWheelImage) return;
    
    setState(prev => ({ ...prev, step: AppStep.PROCESSING }));
    
    try {
      const result = await generateVisualizedCar(state.originalImage, state.config);
      setState(prev => ({ ...prev, processedImage: result, step: AppStep.RESULT }));
    } catch (error: any) {
      console.error("App Processing Error:", error);
      
      const errorMsg = error?.message || "";
      if (errorMsg.includes("429") || errorMsg.includes("RESOURCE_EXHAUSTED")) {
        alert("Ви вичерпали ліміт запитів ШІ на сьогодні. Спробуйте пізніше або використовуйте інший ключ.");
      } else {
        alert("Не вдалося згенерувати зображення. Перевірте з'єднання та спробуйте ще раз.");
      }
      
      setState(prev => ({ ...prev, step: AppStep.CATALOG }));
    }
  };

  const reset = () => {
    setState({
      step: AppStep.UPLOAD,
      originalImage: null,
      processedImage: null,
      config: {
        model: null,
        customWheelImage: undefined,
        aspectRatio: '1:1'
      }
    });
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-brand-bg shadow-2xl overflow-hidden flex flex-col relative">
      <header className="px-4 py-2 border-b border-white/10 flex justify-between items-center bg-brand-bg/80 backdrop-blur sticky top-0 z-50 h-[80px]">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight italic font-brand text-white">WORLD WHEELS</span>
        </div>
        {state.step !== AppStep.ONBOARDING && (
          <button 
            onClick={reset}
            className="text-[10px] text-slate-400 uppercase tracking-widest hover:text-white transition-colors"
          >
            Скинути
          </button>
        )}
      </header>

      <main className="flex-1 overflow-y-auto">
        {state.step === AppStep.ONBOARDING && (
          <Onboarding onStart={nextStep} />
        )}

        {state.step === AppStep.UPLOAD && (
          <PhotoUpload onUpload={handleImageUpload} />
        )}

        {state.step === AppStep.CATALOG && (
          <WheelCatalog 
            config={state.config} 
            onConfigChange={handleConfigChange} 
            onProceed={startProcessing} 
          />
        )}

        {state.step === AppStep.PROCESSING && (
          <Processing />
        )}

        {state.step === AppStep.RESULT && (
          <ResultScreen 
            original={state.originalImage!} 
            result={state.processedImage!} 
            onBack={() => setState(prev => ({ ...prev, step: AppStep.CATALOG }))}
          />
        )}
      </main>
    </div>
  );
};

export default App;