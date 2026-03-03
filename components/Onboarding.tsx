import React from 'react';
import Logo from './Logo';

interface Props {
  onStart: () => void;
}

const Onboarding: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-brand-bg to-brand-dark/30">
      <div className="relative mb-6">
        <Logo className="h-60 w-auto relative z-10" />
      </div>
      
      <p className="text-slate-300 mb-10 max-w-xs text-lg">
        ШІ-візуалізація автомобільних дисків. Побачте майбутнє свого авто за лічені секунди.
      </p>
      
      <div className="space-y-4 w-full">
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand-light font-bold">1</div>
          <div className="text-left">
            <p className="font-semibold text-sm">Завантажте фото</p>
            <p className="text-xs text-slate-400">Зробіть знімок вашого автомобіля</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand-light font-bold">2</div>
          <div className="text-left">
            <p className="font-semibold text-sm">Оберіть диски</p>
            <p className="text-xs text-slate-400">Оберіть бажану модель</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand-light font-bold">3</div>
          <div className="text-left">
            <p className="font-semibold text-sm">Приміряйте</p>
            <p className="text-xs text-slate-400">ШІ миттєво згенерує результат</p>
          </div>
        </div>
      </div>

      <button 
        onClick={onStart}
        className="mt-10 w-full bg-brand hover:bg-brand-light text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-brand/30 active:scale-95 uppercase tracking-widest"
      >
        Почати тюнінг
      </button>
    </div>
  );
};

export default Onboarding;