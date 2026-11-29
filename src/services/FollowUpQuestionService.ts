import { FollowUpQuestion } from '@/types';
import { generateId } from '@/utils/helpers';

const ALL_QUESTIONS: Omit<FollowUpQuestion, 'id' | 'answered' | 'answer' | 'skipped'>[] = [
  {
    key: 'onset',
    question: {
      te: 'ఈ లక్షణాలు ఎప్పుడు మొదలయ్యాయి? (ఎన్ని రోజులుగా ఉన్నాయి?)',
      ta: 'இந்த அறிகுறிகள் எப்போது தொடங்கின?',
      hi: 'ये लक्षण कब शुरू हुए?',
      en: 'When did these symptoms begin?',
    },
  },
  {
    key: 'severity',
    question: {
      te: 'మీ ఇబ్బంది ఎంత తీవ్రంగా ఉంది? (తక్కువ / మధ్యస్థం / ఎక్కువ)',
      ta: 'உங்கள் அசௌகரியம் எவ்வளவு தீவிரமாக உள்ளது?',
      hi: 'आपकी तकलीफ कितनी गंभीर है?',
      en: 'How severe is your discomfort? (Mild / Moderate / Severe)',
    },
  },
  {
    key: 'associated',
    question: {
      te: 'ఇంకా ఏవైనా అదనపు లక్షణాలు ఉన్నాయా? (ఉదా: దగ్గు, వాంతులు, నీరసం)',
      ta: 'வேறு ஏதேனும் கூடுதல் அறிகுறிகள் உள்ளனவா?',
      hi: 'क्या कोई अन्य लक्षण भी हैं?',
      en: 'Are there any additional symptoms? (e.g., cough, nausea, weakness)',
    },
  },
];

const UNKNOWN_RESPONSES = ['తెలియదు', 'చెప్పలేను', 'தெரியாது', 'पता नहीं', "don't know", 'dont know', 'not sure'];

export const FollowUpQuestionService = {
  buildInitialQuestions(alreadyKnownDuration: string, alreadyKnownSeverity: string): FollowUpQuestion[] {
    const questions: FollowUpQuestion[] = [];

    for (const q of ALL_QUESTIONS) {
      if (q.key === 'onset' && alreadyKnownDuration) {
        continue; // Do not ask already answered question
      }
      if (q.key === 'severity' && alreadyKnownSeverity) {
        continue;
      }
      questions.push({
        id: generateId(),
        key: q.key,
        question: q.question,
        answered: false,
        answer: '',
        skipped: false,
      });
    }

    return questions.slice(0, 3); // Maximum 3 questions
  },

  isUnknownAnswer(answer: string): boolean {
    const lower = answer.toLowerCase().trim();
    return UNKNOWN_RESPONSES.some((u) => lower.includes(u.toLowerCase()));
  },
};
