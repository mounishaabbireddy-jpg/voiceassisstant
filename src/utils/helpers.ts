import { Language } from '@/types';

export function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `am_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function formatDate(dateInput: string | Date, lang: Language): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return '';
  const localeMap: Record<Language, string> = {
    te: 'te-IN',
    ta: 'ta-IN',
    hi: 'hi-IN',
    en: 'en-IN',
  };
  try {
    return date.toLocaleDateString(localeMap[lang], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return date.toLocaleDateString('en-IN');
  }
}

export function getLanguageNativeName(lang: Language): string {
  const names: Record<Language, string> = {
    te: 'తెలుగు',
    ta: 'தமிழ்',
    hi: 'हिन्दी',
    en: 'English',
  };
  return names[lang];
}

export function getLanguageEnglishName(lang: Language): string {
  const names: Record<Language, string> = {
    te: 'Telugu',
    ta: 'Tamil',
    hi: 'Hindi',
    en: 'English',
  };
  return names[lang];
}

export function getSpeechLangCode(lang: Language): string {
  const codes: Record<Language, string> = {
    te: 'te-IN',
    ta: 'ta-IN',
    hi: 'hi-IN',
    en: 'en-IN',
  };
  return codes[lang];
}

export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

export function sanitizeInput(text: string): string {
  return text.replace(/[<>]/g, '').trim();
}
