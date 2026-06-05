export type NailShape = 'round' | 'square' | 'oval' | 'almond' | 'stiletto' | 'ballerina';

export type NailLength = 'short' | 'medium' | 'long';

export type NailStyleTheme = 'daily' | 'glam' | 'y2k' | 'minimal' | 'seasonal' | 'special';

export interface SavedDesign {
  id: string;
  name: string;
  userPrompt: string;
  shape: NailShape;
  length: NailLength;
  theme: NailStyleTheme;
  imageUrl: string;
  createdAt: string;
  notes?: string;
  isFavorite?: boolean;
}

export type SkinToneType = 'warm' | 'cool' | 'neutral';

export interface PremiumNailColor {
  id: string;
  name: string;
  hex: string;
  matchRate: number;
  description: string;
  tone: SkinToneType;
  category: string;
}

export interface HealthCheckResult {
  colorStatus: {
    status: 'good' | 'warning' | 'alert';
    title: string;
    description: string;
    details: string;
  };
  shapeStatus: {
    status: 'good' | 'warning' | 'alert';
    title: string;
    description: string;
    details: string;
  };
  textureStatus: {
    status: 'good' | 'warning' | 'alert';
    title: string;
    description: string;
    details: string;
  };
  careTips: {
    productName: string;
    usage: string;
    frequency: string;
    description: string;
  }[];
}
