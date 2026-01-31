export interface Ingredient {
  amount: string;
  unit: string;
  name: string;
}

export interface ExtractionInfo {
  has_transcript: boolean;
  transcript_source: 'subtitles' | 'audio' | 'none';
  transcript_length: number;
  frames_analyzed: number;
  audio_transcribed: boolean;
  total_recipes: number;
}

export interface Recipe {
  id: string;
  user_id?: string;
  title: string;
  source_url: string;
  thumbnail: string;
  servings: number;
  prep_time: string;
  cook_time: string;
  difficulty: string;
  ingredients: Ingredient[];
  instructions: string[];
  tips: string;
  extraction_info?: ExtractionInfo;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface ProgressUpdate {
  step: number;
  message: string;
  percent: number;
}
