import React, { useRef, useState, useEffect } from 'react';
import { WheelConfig, WheelModel } from '../types';
import { Check, Plus, Upload, Image as ImageIcon, LayoutGrid, UserCircle, Info } from 'lucide-react';
import { fetchWheelCatalog } from '../services/catalogService';

interface Props {
  config: WheelConfig;
  onConfigChange: (config: WheelConfig) => void;
  onProceed: () => void;
}

enum CatalogTab {
  STORE = 'STORE',
  CUSTOM = 'CUSTOM'
}

const WheelCatalog: React.FC<Props> = ({ config, onConfigChange, onProceed }) => {
  const [tab, setTab] = useState<CatalogTab>(CatalogTab.STORE);
  const [catalog, setCatalog] = useState<WheelModel[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadCatalog = async () => {
      setLoading(true);
      try {
        const data = await fetchWheelCatalog();
        setCatalog(data);
      } catch (e) {
        console.error("Помилка завантаження каталогу", e);
      } finally {
        setLoading(false);
      }
    };
    loadCatalog();
  }, []);

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        const customModel: WheelModel = {
          id: 'custom',
          name: 'Власний дизайн',
          brand: 'Користувацький',
          imageUrl: base64
        };
        onConfigChange({ 
          ...config, 
          model: customModel,
          customWheelImage: base64 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const selectFromCatalog = (wheel: WheelModel) => {
    onConfigChange({
      ...config,
      model: wheel,
      customWheelImage: wheel.imageUrl
    });
  };

  return (
    <div className="h-full flex flex-col pb-32 bg-brand-bg">
      <div className="p-4 bg-white/5 border-b border-white/10 sticky top-0 z-20 backdrop-blur-lg">
        <div className="flex gap-2 p-1 bg-black/30 rounded-xl mb-4">
          <button 
            onClick={() => setTab(CatalogTab.STORE)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${tab === CatalogTab.STORE ? 'bg-brand text-white' : 'text-slate-400'}`}
          >
            <LayoutGrid className="w-4 h-4" />
            Каталог
          </button>
          <button 
            onClick={() => setTab(CatalogTab.CUSTOM)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${tab === CatalogTab.CUSTOM ? 'bg-brand text-white' : 'text-slate-400'}`}
          >
            <UserCircle className="w-4 h-4" />
            Свій дизайн
          </button>
        </div>
        <h2 className="text-center text-lg font-bold font-brand uppercase tracking-wider">
          {tab === CatalogTab.STORE ? 'Вибір моделі' : 'Ваше фото диска'}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8">
        {tab === CatalogTab.STORE ? (
          <div className="space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-8 h-8 border-2 border-brand border-t-transparent animate-spin rounded-full"></div>
                <p className="text-slate-400 text-sm">Завантаження...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {catalog.map((wheel) => (
                  <button
                    key={wheel.id}
                    onClick={() => selectFromCatalog(wheel)}
                    className={`group flex bg-white/5 rounded-3xl overflow-hidden border transition-all ${
                      config.model?.id === wheel.id ? 'border-brand ring-2 ring-brand/20' : 'border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="w-1/3 aspect-square bg-black/40 p-2 relative">
                      <img 
                        src={wheel.imageUrl} 
                        alt={wheel.name} 
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                      {config.model?.id === wheel.id && (
                        <div className="absolute inset-0 bg-brand/20 flex items-center justify-center backdrop-blur-[1px]">
                          <Check className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-4 text-left flex flex-col justify-center">
                      <p className="text-[10px] font-bold text-brand-light uppercase tracking-widest">{wheel.brand}</p>
                      <h4 className="text-sm font-bold text-white mb-1">{wheel.name}</h4>
                      {wheel.description && (
                        <p className="text-[10px] text-slate-400 line-clamp-2 mb-2 leading-tight">{wheel.description}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <section className="flex flex-col items-center py-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className={`w-full aspect-square max-w-[280px] flex flex-col items-center justify-center transition-all rounded-[2.5rem] relative border-4 border-dashed shadow-2xl overflow-hidden group ${
                config.customWheelImage && tab === CatalogTab.CUSTOM
                  ? 'border-brand bg-brand/5' 
                  : 'border-white/10 hover:border-brand/40 hover:bg-white/5'
              }`}
            >
              {config.customWheelImage && config.model?.id === 'custom' ? (
                <>
                  <img src={config.customWheelImage} alt="Ваш дизайн" className="w-full h-full object-contain p-4" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                     <Upload className="w-8 h-8 text-white" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand/20 flex items-center justify-center text-brand-light mb-4">
                    <Plus className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-bold text-white">Завантажити фото</h3>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleCustomUpload} accept="image/*" className="hidden" />
            </button>
          </section>
        )}

        <div className="space-y-6">
          <div className="bg-brand/5 p-4 rounded-2xl border border-brand/20 flex gap-4 items-start">
            <Info className="w-5 h-5 text-brand-light shrink-0" />
            <p className="text-[10px] text-slate-400 leading-relaxed">
              ШІ автоматично підбере оптимальний розмір дисків для вашого авто, щоб вони виглядали максимально стильно та органічно.
            </p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-brand-bg/90 backdrop-blur-xl border-t border-white/10 z-50">
        <button 
          disabled={!config.customWheelImage}
          onClick={onProceed}
          className={`w-full py-5 rounded-2xl font-bold transition-all ${
            config.customWheelImage 
              ? 'bg-brand text-white shadow-lg shadow-brand/40' 
              : 'bg-white/5 text-slate-600 cursor-not-allowed'
          }`}
        >
          <span className="font-brand uppercase tracking-widest text-sm">Візуалізувати</span>
        </button>
      </div>
    </div>
  );
};

export default WheelCatalog;