
import React, { useState, useEffect } from 'react';

const Processing: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "Аналіз перспективи авто...",
    "Виявлення поточних дисків...",
    "Застосування високоточних моделей...",
    "Симуляція освітлення та відблисків...",
    "Фіналізація рендеру...",
    "Майже готово, додаємо деталі..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 bg-brand-bg text-center">
      <div className="relative mb-12">
        <div className="w-32 h-32 rounded-full border-4 border-white/5 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-transparent"></div>
          <div className="w-24 h-24 rounded-full border-8 border-t-brand-light border-r-brand border-b-brand-dark border-l-white/10 animate-spin"></div>
        </div>
        <div className="absolute -inset-4 bg-brand/10 blur-2xl -z-10 rounded-full"></div>
      </div>

      <h2 className="text-xl font-brand font-bold mb-4 animate-pulse uppercase tracking-tight">РЕНДЕРИНГ ШІ</h2>
      <p className="text-slate-400 text-sm h-12 flex items-center justify-center italic">
        {messages[messageIndex]}
      </p>

      <div className="w-full bg-white/5 h-1.5 rounded-full mt-12 overflow-hidden">
        <div className="h-full bg-brand rounded-full w-full origin-left animate-[loading_8s_ease-in-out_infinite]"></div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: scaleX(0); }
          20% { transform: scaleX(0.15); }
          40% { transform: scaleX(0.4); }
          70% { transform: scaleX(0.8); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};

export default Processing;
