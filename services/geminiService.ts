
import { GoogleGenAI } from "@google/genai";
import { WheelConfig } from "../types";

/**
 * Допоміжна функція для затримки (sleep)
 */
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Перетворює URL або Blob у Base64 рядок
 */
const urlToBase64 = async (url: string): Promise<string> => {
  if (url.startsWith('data:')) return url;
  
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Помилка конвертації URL у Base64:", error);
    // Якщо CORS блокує прямий fetch, ми не зможемо передати це зображення в Gemini через inlineData
    // У реальному проекті тут потрібен був би проксі-сервер
    return url; 
  }
};

/**
 * Основна функція генерації з підтримкою повторних спроб
 */
export const generateVisualizedCar = async (
  originalImageBase64: string,
  config: WheelConfig,
  retries = 3,
  delay = 2000
): Promise<string> => {
  // Використовуємо наданий клієнтом API ключ
  const ai = new GoogleGenAI({ apiKey: 'AIzaSyCTIImIDNNKKDcZ0nx1kJCAZAwDFyFoLgA' });
  
  const carBase64Data = originalImageBase64.split(',')[1];
  const carMimeType = originalImageBase64.split(';')[0].split(':')[1];

  const promptText = `
    SYSTEM INSTRUCTION: STRICT IMAGE OVERLAY (NO GENERATION)

    ТЫ — ИНСТРУМЕНТ ЦИФРОВОЙ СКЛЕЙКИ (OVERLAY TOOL). Твоя задача — взять файл диска (Asset) и перенести его на фото (Source) без изменения его внутренней структуры.

    ДИРЕКТИВЫ:

    1. PIXEL-PERFECT MAPPING: Ты должен сохранить 100% визуальных данных диска. Запрещено перерисовывать спицы, менять их количество, цвет или форму.

    2. ZERO CREATIVITY: Любое изменение дизайна диска считается критической ошибкой. Если ты не можешь наложить диск, не меняя его — не делай наложение.

    3. ANCHORING: 
       * Совмести центр диска строго с центром ступицы колеса.
       * Растяни/сверни (warp) изображение диска ровно по границе внутреннего диаметра шины.

    4. OPACITY & ALPHA: Используй только прозрачность файла диска. Не добавляй свои тени поверх диска, не меняй его яркость более чем на 5%.

    5. PRIORITY: Оригинальный файл диска имеет абсолютный приоритет перед фоном фото. Диск должен выглядеть как физически наложенный объект, а не как часть сгенерированного изображения.

    ФОРМАТ ОТВЕТА: Выполняй наложение. Если ты чувствуешь, что хочешь "улучшить" диск — остановись и используй оригинал.
  `;

  const parts: any[] = [{ text: promptText }];
  parts.push({ inlineData: { data: carBase64Data, mimeType: carMimeType } });

  if (config.customWheelImage) {
    // Конвертуємо URL у Base64, якщо це посилання на каталог
    const wheelFullBase64 = await urlToBase64(config.customWheelImage);
    
    if (wheelFullBase64.startsWith('data:')) {
      const wheelBase64Data = wheelFullBase64.split(',')[1];
      const wheelMimeType = wheelFullBase64.split(';')[0].split(':')[1];
      parts.push({ inlineData: { data: wheelBase64Data, mimeType: wheelMimeType } });
    } else {
      // Якщо не вдалося сконвертувати (CORS), просто додаємо текст (хоча це гірше для ШІ)
      console.warn("Не вдалося завантажити зображення диска для ШІ через обмеження браузера (CORS).");
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio || "1:1"
        }
      }
    });

    if (!response.candidates?.[0]?.content?.parts) {
       throw new Error("Модель не повернула відповідь");
    }

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("Зображення не згенеровано");
  } catch (error: any) {
    const errorMsg = error?.message || "";
    const isQuotaError = errorMsg.includes("429") || errorMsg.includes("RESOURCE_EXHAUSTED");

    if (isQuotaError && retries > 0) {
      console.warn(`Quota exceeded. Retrying in ${delay}ms... (${retries} attempts left)`);
      await sleep(delay);
      return generateVisualizedCar(originalImageBase64, config, retries - 1, delay * 2);
    }

    throw error;
  }
};
