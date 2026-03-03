export enum AppStep {
  ONBOARDING = 'ONBOARDING',
  UPLOAD = 'UPLOAD',
  CATALOG = 'CATALOG',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT'
}

export interface WheelModel {
  id: string | number;
  name: string;
  brand: string;
  imageUrl: string;
  description?: string;
}

export type SupportedAspectRatio = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

export interface WheelConfig {
  model: WheelModel | null;
  customWheelImage?: string;
  aspectRatio?: SupportedAspectRatio;
}

export interface AppState {
  step: AppStep;
  originalImage: string | null;
  processedImage: string | null;
  config: WheelConfig;
}

export const WHEEL_MODELS: WheelModel[] = [];