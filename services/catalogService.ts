import { WheelModel } from "../types";

// Оновлений масив даних з новими прямими посиланнями на зображення
const STATIC_CATALOG = [
  {
    "id": 1,
    "name": "Mercedes Original Style",
    "image_url": "https://i.postimg.cc/nzdKHvNf/1_58t6k7a5Sy_JMJMkv_OKSw6b_Iw_TSj_Os_F2gwz_BJJs_Y6QSA_result.jpg",
    "description": "Класичний дизайн Mercedes. Елегантність та статус."
  },
  {
    "id": 2,
    "name": "BMW 554 Style (M-Perf)",
    "image_url": "https://i.postimg.cc/nzVYbdRm/1_MXF907a4n_Zh_LZB_VE9Nf_O0Vyn57Dch_OS3_fms16l_ZLL_result.jpg",
    "description": "M-Performance дизайн. Спортивний характер."
  },
  {
    "id": 3,
    "name": "Audi Sport Design (V1)",
    "image_url": "https://i.postimg.cc/C1vCFj90/1_OSf2h7a4lc7AMBf_Di_NMa_Gp_Uml8h_IJhf_Yw_Cu_Xz_EYunc_RA_%D1%80%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82.jpg",
    "description": "Сучасний дизайн Audi Sport."
  },
  {
    "id": 4,
    "name": "Audi RS Performance",
    "image_url": "https://i.postimg.cc/xCjyDsxH/1_sh8USba4Hv_Yi_pz7f_Ce_ETwvo_HPCq6Jzg_Iu_Uc9KTg_Fvyi_result.jpg",
    "description": "Максимальна продуктивність RS серії."
  },
  {
    "id": 5,
    "name": "BMW M-Style Staggered",
    "image_url": "https://i.postimg.cc/HxW4DSZX/1_T1Qy7a4Vd_Rmf_Nf_ZLqi_TVCNp_V9Luatf_CZmd_X1u_Bi_Xd7m_result.jpg",
    "description": "Різноширокий комплект M-Style."
  },
  {
    "id": 6,
    "name": "Audi Exclusive Line",
    "image_url": "https://i.postimg.cc/nzdKHvN8/470919805_18387818449100100_5623026234295241723_n_result.jpg",
    "description": "Ексклюзивна лінійка для поціновувачів."
  },
  {
    "id": 7,
    "name": "Audi Turbine Dark",
    "image_url": "https://i.postimg.cc/3RrC5LS2/IMG_3422_result.jpg",
    "description": "Темний турбінний дизайн."
  },
  {
    "id": 8,
    "name": "Toyota/Lexus Luxury",
    "image_url": "https://i.postimg.cc/mDd3bQJY/IMG_7211_result.jpg",
    "description": "Преміальний вигляд для позашляховиків."
  },
  {
    "id": 9,
    "name": "Tesla Turbine Aero",
    "image_url": "https://i.postimg.cc/pT0Q2D43/IMG_7452.jpg",
    "description": "Аеродинамічний дизайн у стилі Turbine."
  },
  {
    "id": 10,
    "name": "BMW Competition Stag",
    "image_url": "https://i.postimg.cc/XJ2KVwms/IMG_8567_(1)_result.jpg",
    "description": "Competition пакет. Агресивний вигляд."
  }
];

/**
 * Функція вибору дисків з каталогу.
 * Перетворює вхідний масив у формат, зрозумілий додатку.
 */
export const fetchWheelCatalog = async (): Promise<WheelModel[]> => {
  // Симулюємо затримку мережі для плавності UI
  await new Promise(resolve => setTimeout(resolve, 500));

  return STATIC_CATALOG.map(item => {
    // Спроба автоматично визначити бренд з назви
    let brand = 'Premium';
    const nameLower = item.name.toLowerCase();
    
    if (nameLower.includes('bmw')) brand = 'BMW';
    else if (nameLower.includes('mercedes') || nameLower.includes('amg')) brand = 'Mercedes';
    else if (nameLower.includes('audi')) brand = 'Audi';
    else if (nameLower.includes('tesla')) brand = 'Tesla';
    else if (nameLower.includes('toyota') || nameLower.includes('lexus')) brand = 'Lexus';

    return {
      id: String(item.id),
      name: item.name,
      brand: brand,
      imageUrl: item.image_url,
      description: item.description
    };
  });
};