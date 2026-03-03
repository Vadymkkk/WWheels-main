
import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, Check, RotateCcw, Info, ArrowRight } from 'lucide-react';

interface Props {
  onUpload: (base64: string) => void;
}

const PhotoUpload: React.FC<Props> = ({ onUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (preview) onUpload(preview);
  };

  // Компонент схематичного авто для інструкції
  const CarGuideIllustration = () => (
    <div className="relative w-full aspect-video bg-white/5 rounded-3xl border-2 border-dashed border-brand/30 flex items-center justify-center overflow-hidden mb-6">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#0097a7_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      {/* Пунктирна рамка фокусу */}
      <div className="absolute inset-8 border border-white/20 rounded-xl">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-light"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-light"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-light"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-light"></div>
      </div>

      {/* Схематичне авто (вид збоку) */}
      <svg viewBox="0 0 200 80" className="w-2/3 h-auto text-white/40 fill-none stroke-current" strokeWidth="1.5">
        <path d="M20 60 L180 60 L175 45 C170 35 155 35 145 35 L120 35 L100 20 L50 20 L35 35 L25 35 C15 35 10 45 20 60 Z" />
        <circle cx="50" cy="60" r="12" fill="#081c22" strokeDasharray="3 2" className="text-brand-light" />
        <circle cx="140" cy="60" r="12" fill="#081c22" strokeDasharray="3 2" className="text-brand-light" />
        <path d="M60 35 L60 20 M120 35 L100 20" opacity="0.5" />
      </svg>
      
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <span className="text-[10px] font-bold text-brand-light uppercase tracking-[0.2em] bg-brand-bg/80 px-3 py-1 rounded-full border border-brand/20">
          Правильний ракурс (Side View)
        </span>
      </div>
    </div>
  );

  if (showGuide && !preview) {
    return (
      <div className="p-6 h-full flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
          <Info className="text-brand-light w-6 h-6" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4 font-brand uppercase tracking-tight">Важливе налаштування</h2>
        <p className="text-slate-300 mb-8 leading-relaxed">
          Для того, щоб ШІ точно «вписав» диски, фотографуйте автомобіль <span className="text-brand-light font-bold">строго збоку</span>. 
          Колеса мають бути чітко видимі та не закриті іншими предметами.
        </p>

        <CarGuideIllustration />

        <button 
          onClick={() => setShowGuide(false)}
          className="w-full bg-brand hover:bg-brand-light text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand/20"
        >
          Зрозумів, до завантаження
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col animate-in fade-in duration-300">
      <h2 className="text-2xl font-bold mb-2">Завантажте фото авто</h2>
      <p className="text-slate-400 text-sm mb-6">Використовуйте зроблене раніше фото або створіть нове.</p>
      
      {!preview ? (
        <div className="flex-1 flex flex-col gap-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
          >
            <ImageIcon className="w-16 h-16 text-brand/40 mb-4 group-hover:scale-110 group-hover:text-brand/60 transition-all" />
            <p className="font-semibold">Обрати з галереї</p>
            <p className="text-xs text-slate-500 mt-2">Підтримуються JPG та PNG</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
             <button 
                onClick={() => {
                   if (fileInputRef.current) {
                      fileInputRef.current.setAttribute('capture', 'environment');
                      fileInputRef.current.click();
                   }
                }}
                className="flex items-center justify-center gap-3 bg-brand/10 py-6 rounded-2xl border border-brand/30 hover:bg-brand/20 transition-colors"
             >
                <Camera className="w-6 h-6 text-brand-light" />
                <span className="font-semibold">Відкрити камеру</span>
             </button>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          <div className="flex-1 bg-black rounded-3xl overflow-hidden relative border border-white/10">
            <img src={preview} alt="Попередній перегляд" className="w-full h-full object-contain" />
            <div className="absolute top-4 right-4 bg-brand text-white p-2 rounded-full shadow-lg">
              <Check className="w-5 h-5" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <button 
              onClick={() => setPreview(null)}
              className="flex items-center justify-center gap-2 bg-white/5 py-4 rounded-xl text-slate-300 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
              Перезняти
            </button>
            <button 
              onClick={handleConfirm}
              className="bg-brand py-4 rounded-xl text-white font-bold hover:bg-brand-light shadow-lg shadow-brand/20"
            >
              Наступний крок
            </button>
          </div>
        </div>
      )}

      <button 
        onClick={() => setShowGuide(true)}
        className="mt-6 text-[10px] text-slate-500 uppercase tracking-widest hover:text-brand-light flex items-center justify-center gap-2"
      >
        <Info className="w-3 h-3" />
        Переглянути поради ще раз
      </button>
    </div>
  );
};

export default PhotoUpload;
