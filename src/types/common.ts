export type Language = 'en' | 'fr';

export type ContentStatus =
  | 'demo'
  | 'imported'
  | 'pending_review'
  | 'verified'
  | 'rejected';

export interface LocalizedText {
  en: string;
  fr: string;
}
