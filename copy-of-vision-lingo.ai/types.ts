export enum LanguageCode {
  English = "English",
  Tamil = "Tamil",
  Hindi = "Hindi",
  French = "French",
  German = "German",
  Spanish = "Spanish",
  Japanese = "Japanese",
  Chinese = "Chinese",
  Arabic = "Arabic",
  Russian = "Russian"
}

export interface AnalysisResult {
  englishCaption: string;
  translatedCaption: string;
}

export interface ImageState {
  file: File | null;
  previewUrl: string | null;
  base64: string | null;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: AnalysisResult | null;
}
