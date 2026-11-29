import { Language, Symptom } from '@/types';
import { generateId } from '@/utils/helpers';

export interface ExtractionResult {
  symptoms: Symptom[];
  duration: string;
  severity: string;
  originalText: string;
  organizedEnglish: string;
  isPrototypeNote: string;
}

interface SymptomKeywordEntry {
  keywords: string[];
  nameEn: string;
  nameTe: string;
  nameTa: string;
  nameHi: string;
}

const SYMPTOM_DICTIONARY: SymptomKeywordEntry[] = [
  {
    keywords: ['జ్వరం', 'fever', 'కాయ்ச்சல்', 'कாய்ச்சல்', 'बुखार', 'temperature', 'వేడి'],
    nameEn: 'Fever',
    nameTe: 'జ్వరం',
    nameTa: 'காய்ச்சல்',
    nameHi: 'बुखार',
  },
  {
    keywords: ['తలనొప్పి', 'తల నొప్పి', 'headache', 'தலைவலி', 'सिरदर्द', 'सिर दर्द'],
    nameEn: 'Headache',
    nameTe: 'తలనొప్పి',
    nameTa: 'தலைவலி',
    nameHi: 'सिरदर्द',
  },
  {
    keywords: ['శరీరం నొప్పి', 'శరీరం నొప్పుతోంది', 'ఒళ్ళు నొప్పులు', 'body pain', 'body ache', 'உடல் வலி', 'शरीर दर्द', 'बदन दर्द'],
    nameEn: 'Body Pain',
    nameTe: 'శరీర నొప్పి',
    nameTa: 'உடல் வலி',
    nameHi: 'बदन दर्द',
  },
  {
    keywords: ['దగ్గు', 'cough', 'இருமல்', 'खांसी'],
    nameEn: 'Cough',
    nameTe: 'దగ్గు',
    nameTa: 'இருமல்',
    nameHi: 'खांसी',
  },
  {
    keywords: ['జలుబు', 'cold', 'சளி', 'जुकाम', 'सर्दी'],
    nameEn: 'Cold / Runny Nose',
    nameTe: 'జలుబు',
    nameTa: 'சளி',
    nameHi: 'जुकाम',
  },
  {
    keywords: ['కడుపు నొప్పి', 'కడుపులో నొప్పి', 'stomach pain', 'abdominal pain', 'வயிற்று வலி', 'पेट दर्द'],
    nameEn: 'Stomach Pain',
    nameTe: 'కడుపు నొప్పి',
    nameTa: 'வயிற்று வலி',
    nameHi: 'पेट दर्द',
  },
  {
    keywords: ['వాంతులు', 'వాంతి', 'vomiting', 'nausea', 'வாந்தி', 'उल्टी'],
    nameEn: 'Vomiting / Nausea',
    nameTe: 'వాంతులు',
    nameTa: 'வாந்தி',
    nameHi: 'उल्टी',
  },
  {
    keywords: ['విరేచనాలు', 'diarrhea', 'loose motions', 'வயிற்றுப்போக்கு', 'दस्त'],
    nameEn: 'Diarrhea',
    nameTe: 'విరేచనాలు',
    nameTa: 'வயிற்றுப்போக்கு',
    nameHi: 'दस्त',
  },
  {
    keywords: ['గొంతు నొప్పి', 'sore throat', 'throat pain', 'தொண்டை வலி', 'गले में दर्द'],
    nameEn: 'Sore Throat',
    nameTe: 'గొంతు నొప్పి',
    nameTa: 'தொண்டை வலி',
    nameHi: 'गले में दर्द',
  },
  {
    keywords: ['కళ్ళు తిరుగుతున్నాయి', 'తల తిరుగుతోంది', 'dizziness', 'dizzy', 'vertigo', 'மயக்கம்', 'चक्कर'],
    nameEn: 'Dizziness',
    nameTe: 'కళ్ళు తిరగడం',
    nameTa: 'தலைச்சுற்றல்',
    nameHi: 'चक्कर आना',
  },
  {
    keywords: ['నీరసం', 'అలసట', 'weakness', 'fatigue', 'tired', 'சோர்வு', 'कमजोरी', 'थकान'],
    nameEn: 'Weakness / Fatigue',
    nameTe: 'నీరసం / అలసట',
    nameTa: 'சோர்வு',
    nameHi: 'कमजोरी',
  },
  {
    keywords: ['కీళ్ల నొప్పులు', 'మోకాళ్ళ నొప్పి', 'joint pain', 'knee pain', 'மூட்டு வலி', 'जोड़ों का दर्द'],
    nameEn: 'Joint Pain',
    nameTe: 'కీళ్ల నొప్పులు',
    nameTa: 'மூட்டு வலி',
    nameHi: 'जोड़ों का दर्द',
  },
  {
    keywords: ['నిద్ర రావడం లేదు', 'నిద్ర రాదు', 'insomnia', 'sleeplessness', 'தூக்கமின்மை', 'नींद न आना'],
    nameEn: 'Sleep Difficulty',
    nameTe: 'నిద్రలేమి',
    nameTa: 'தூக்கமின்மை',
    nameHi: 'नींद की कमी',
  },
];

const DURATION_PATTERNS: { pattern: RegExp; en: string }[] = [
  { pattern: /రెండు రోజులు|రెండు రోజులుగా|2 రోజులు|two days|2 days|இரண்டு நாட்கள்|दो दिन/i, en: 'Two days' },
  { pattern: /మూడు రోజులు|మూడు రోజులుగా|3 రోజులు|three days|3 days|மூன்று நாட்கள்|तीन दिन/i, en: 'Three days' },
  { pattern: /ఒక రోజు|నిన్నటి నుండి|1 day|yesterday|one day|நேற்று|कल से/i, en: 'One day (since yesterday)' },
  { pattern: /వారం|ఒక వారం|week|7 days|ஒரு வாரம்|एक सप्ताह/i, en: 'One week' },
  { pattern: /ఈరోజు|నేడు|today|இன்று|आज/i, en: 'Since today' },
];

export const SymptomExtractionService = {
  extractSymptoms(text: string, lang: Language): ExtractionResult {
    const lower = text.toLowerCase();
    const found: Symptom[] = [];

    for (const entry of SYMPTOM_DICTIONARY) {
      const matched = entry.keywords.some((kw) => lower.includes(kw.toLowerCase()));
      if (matched) {
        const localized =
          lang === 'te'
            ? entry.nameTe
            : lang === 'ta'
              ? entry.nameTa
              : lang === 'hi'
                ? entry.nameHi
                : entry.nameEn;

        found.push({
          id: generateId(),
          nameEn: entry.nameEn,
          nameLocalized: localized,
          severity: 'not_specified',
        });
      }
    }

    let duration = '';
    for (const dp of DURATION_PATTERNS) {
      if (dp.pattern.test(text)) {
        duration = dp.en;
        break;
      }
    }

    let severity = '';
    if (/తీవ్రమైన|చాలా ఎక్కువ|severe|intense|அதிகம்|गंभीर|बहुत ज्यादा/i.test(text)) {
      severity = 'Severe (patient-reported)';
    } else if (/మధ్యస్థం|moderate|பரவாயில்லை|मध्यम/i.test(text)) {
      severity = 'Moderate (patient-reported)';
    } else if (/కొంచెం|తక్కువ|mild|slight|சிறிது|हल्का/i.test(text)) {
      severity = 'Mild (patient-reported)';
    }

    const symptomNames = found.map((s) => s.nameEn);
    const organizedParts: string[] = [];
    if (symptomNames.length > 0) {
      organizedParts.push(`Reported symptoms: ${symptomNames.join(', ')}`);
    } else {
      organizedParts.push('Patient statement recorded (no preset keywords matched)');
    }
    if (duration) organizedParts.push(`Duration: ${duration}`);
    if (severity) organizedParts.push(`Severity: ${severity}`);

    return {
      symptoms: found,
      duration,
      severity,
      originalText: text,
      organizedEnglish: organizedParts.join(' | '),
      isPrototypeNote: 'Keyword-based prototype extraction — not a clinical assessment.',
    };
  },
};
