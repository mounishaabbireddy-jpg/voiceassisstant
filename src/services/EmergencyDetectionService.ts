import { EmergencyAlertResult } from '@/types';

const EMERGENCY_KEYWORDS = [
  // Telugu
  'ఛాతిలో తీవ్రమైన నొప్పి',
  'ఛాతిలో నొప్పి',
  'ఛాతి నొప్పి',
  'గుండె నొప్పి',
  'ఊపిరి ఆడట్లేదు',
  'ఊపిరి పీల్చుకోలేకపోతున్నాను',
  'శ్వాస ఆడట్లేదు',
  'స్పృహ తప్పుతోంది',
  'స్పృహ కోల్పోవడం',
  'రక్తస్రావం',
  'తీవ్రమైన రక్తస్రావం',
  'పక్షవాతం',
  'తీవ్రమైన గాయం',
  'ఆత్మహత్య',
  'చనిపోవాలని',
  // English
  'chest pain',
  'severe chest pain',
  'heart attack',
  'cant breathe',
  "can't breathe",
  'cannot breathe',
  'severe breathing difficulty',
  'difficulty breathing',
  'shortness of breath',
  'unconscious',
  'unconsciousness',
  'fainted',
  'heavy bleeding',
  'severe bleeding',
  'stroke',
  'severe injury',
  'suicidal',
  'suicide',
  'kill myself',
  // Tamil
  'நெஞ்சு வலி',
  'மூச்சு விட முடியவில்லை',
  'மயக்கம்',
  'அதிக இரத்தப்போக்கு',
  'தற்கொலை',
  // Hindi
  'सीने में दर्द',
  'सांस लेने में तकलीफ',
  'बेहोशी',
  'भारी रक्तस्राव',
  'आत्महत्या',
];

export const EmergencyDetectionService = {
  detectEmergency(text: string): EmergencyAlertResult {
    const normalized = text.toLowerCase().trim();
    const matchedKeywords = EMERGENCY_KEYWORDS.filter((kw) =>
      normalized.includes(kw.toLowerCase())
    );

    const detected = matchedKeywords.length > 0;

    return {
      detected,
      keywords: matchedKeywords,
      message: {
        te: 'మీరు చెప్పిన లక్షణాలు (ఉదా. ఛాతి నొప్పి / శ్వాస సమస్య) అత్యవసర పరిస్థితిని సూచించవచ్చు. దయచేసి ఆలస్యం చేయకుండా వెంటనే సమీపంలోని ఆసుపత్రికి వెళ్లండి లేదా 108కు కాల్ చేయండి.',
        en: 'Your statement may indicate a medical emergency. Do not delay — please contact emergency services (108 / 112) or visit the nearest hospital immediately.',
        ta: 'நீங்கள் கூறிய அறிகுறிகள் அவசரநிலையைக் குறிக்கலாம். உடனடியாக 108 ஐ அழைக்கவும் அல்லது அருகிலுள்ள மருத்துவமனைக்குச் செல்லவும்.',
        hi: 'आपके द्वारा बताए गए लक्षण चिकित्सा आपातकाल का संकेत हो सकते हैं। कृपया तुरंत 108 पर कॉल करें या नजदीकी अस्पताल जाएं।',
      },
    };
  },
};
