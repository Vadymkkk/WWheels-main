
import React, { useState } from 'react';
import { Share2, Download, ChevronLeft, Eye, EyeOff, CreditCard, Loader2 } from 'lucide-react';
import WatermarkOverlay from './WatermarkOverlay';

interface Props {
  original: string;
  result: string;
  onBack: () => void;
}

const ResultScreen: React.FC<Props> = ({ original, result, onBack }) => {
  const [showOriginal, setShowOriginal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Функція для накладання водяного знаку на Canvas перед експортом
  const processImageWithWatermark = async (imageUrl: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          
          if (!ctx) throw new Error('Canvas context failed');

          // 1. Малюємо основне зображення
          ctx.drawImage(img, 0, 0);

          // 2. Налаштування стилю водяного знаку
          // Масштабуємо розмір тексту відносно розміру зображення
          // (Базове налаштування під 1024px ширини)
          const scaleFactor = Math.max(1, img.width / 600);
          const fontSize = Math.floor(12 * scaleFactor);
          const gridStep = Math.floor(60 * scaleFactor);

          ctx.save();
          // Важливо: режим overlay для "вбирання" кольорів
          ctx.globalCompositeOperation = 'overlay'; 
          ctx.globalAlpha = 0.12;
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `900 ${fontSize}px Montserrat, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          // 3. Малюємо патерн
          // Обчислюємо діагональ, щоб покрити весь повернутий простір
          const diagonal = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
          
          // Центруємо контекст, повертаємо і зміщуємось назад
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate(-45 * Math.PI / 180);
          ctx.translate(-diagonal, -diagonal);

          // Заповнюємо сітку текстом
          for (let x = 0; x < diagonal * 2; x += gridStep) {
            for (let y = 0; y < diagonal * 2; y += gridStep) {
              ctx.fillText('WORLD WHEELS', x, y);
            }
          }
          
          ctx.restore();

          canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Canvas to Blob failed'));
          }, 'image/png');

        } catch (err) {
          reject(err);
        }
      };
      img.onerror = (e) => reject(e);
      img.src = imageUrl;
    });
  };

  const handleDownload = async () => {
    try {
      setIsProcessing(true);
      const blob = await processImageWithWatermark(result);
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = 'world-wheels-visualization.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      alert("Не вдалося підготувати зображення до завантаження.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayment = () => {
    window.open('https://www.instagram.com/worldwheels_ua?igsh=MW4yYjBvZmh6dDB3NQ==', '_blank');
  };

  const handleShare = async () => {
    if (!navigator.share) {
      alert("На жаль, ваш браузер не підтримує функцію 'Поділитися'.");
      return;
    }

    try {
      setIsProcessing(true);
      const blob = await processImageWithWatermark(result);
      const file = new File([blob], 'car-render.png', { type: 'image/png' });
      
      await navigator.share({
        files: [file],
        title: 'Мій новий стиль дисків від World Wheels!',
        text: 'Оцініть, як виглядає моє авто з новими дисками у World Wheels!',
      });
    } catch (err: any) {
      // Ignore AbortError which happens when the user cancels the share dialog
      if (err.name !== 'AbortError') {
        console.error('Sharing failed', err);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-6 bg-brand-bg pb-12 overflow-y-auto">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <div className="px-3 py-1 bg-brand/20 text-brand-light rounded-full text-[10px] font-bold uppercase tracking-widest border border-brand/30">
          Згенеровано ШІ
        </div>
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/5 group shrink-0">
        {/* Comparison Layers */}
        <img 
          src={original} 
          alt="Оригінал" 
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${showOriginal ? 'opacity-100' : 'opacity-0'}`}
        />
        <img 
          src={result} 
          alt="Результат" 
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${!showOriginal ? 'opacity-100' : 'opacity-0'}`}
        />
        
        {/* Watermark Pattern (only on Result) for visual display */}
        {!showOriginal && <WatermarkOverlay />}
        
        {/* Floating Label */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-bold text-white uppercase z-20 border border-white/10">
          {showOriginal ? 'ДО (ОРИГІНАЛ)' : 'ПІСЛЯ (ШІ)'}
        </div>
      </div>

      {/* Compare Button - Moved Outside */}
      <button 
        onMouseDown={() => setShowOriginal(true)}
        onMouseUp={() => setShowOriginal(false)}
        onMouseLeave={() => setShowOriginal(false)}
        onTouchStart={() => setShowOriginal(true)}
        onTouchEnd={() => setShowOriginal(false)}
        className="mt-4 w-full bg-white/5 hover:bg-white/10 border border-white/10 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-white shadow-md active:scale-[0.98] transition-all select-none"
      >
        {showOriginal ? <EyeOff className="w-5 h-5 text-brand-light" /> : <Eye className="w-5 h-5 text-brand-light" />}
        <span>Утримуйте для порівняння</span>
      </button>

      {/* Main Actions Grid */}
      <div className="grid grid-cols-2 gap-4 mt-4 shrink-0">
        <button 
          onClick={handleDownload}
          disabled={isProcessing}
          className="flex items-center justify-center gap-3 bg-white/5 py-4 rounded-2xl border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
          Зберегти
        </button>
        <button 
          onClick={handleShare}
          disabled={isProcessing}
          className="flex items-center justify-center gap-3 bg-white/5 py-4 rounded-2xl border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Share2 className="w-5 h-5" />}
          Поділитися
        </button>
      </div>

      {/* Info & Purchase Block */}
      <div className="mt-8 bg-gradient-to-br from-brand/10 to-brand-bg p-6 rounded-3xl border border-brand/20 shadow-inner">
        <h4 className="font-bold mb-2 text-brand-light flex items-center gap-2">
          Сподобався вигляд?
        </h4>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Ви можете замовити ці диски з доставкою та професійним шиномонтажем у <span className="text-white font-bold">м. Харків</span> прямо зараз.
        </p>
        
        <button 
          onClick={handlePayment}
          className="w-full flex items-center justify-center gap-3 bg-brand py-5 rounded-2xl text-white font-bold hover:bg-brand-light transition-all shadow-xl shadow-brand/40 active:scale-[0.98]"
        >
          <CreditCard className="w-6 h-6" />
          <span className="text-lg">Замовити</span>
        </button>
      </div>

      <p className="mt-6 text-center text-[10px] text-slate-600 uppercase tracking-widest">
        World Wheels — Ваш стиль, наші технології
      </p>
    </div>
  );
};

export default ResultScreen;
