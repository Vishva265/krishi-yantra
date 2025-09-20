export interface FormData {
  cropType: string;
  location: string;
  soilPH: string;
  pastYield: string;
}

export interface PredictionResult {
  yield?: number;
  confidence?: number;
}

export interface LanguageTranslations {
  greeting: string;
  tagline: string;
  predictYield: string;
  weatherUpdate: string;
  soilHealth: string;
  recommendations: string;
  cropType: string;
  location: string;
  soilPH: string;
  pastYield: string;
  predict: string;
  result: string;
  confidence: string;
  irrigation: string;
  fertilization: string;
  pestControl: string;
  temperature: string;
  rainfall: string;
  humidity: string;
  fertility: string;
  moisture: string;
  offlineMode: string;
}

export interface Languages {
  English: LanguageTranslations;
  Hindi: LanguageTranslations;
}
