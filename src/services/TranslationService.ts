import { DoctorResponse, Language } from '@/types';

const PHRASE_MAP: Array<{ en: RegExp; te: string; ta: string; hi: string }> = [
  {
    en: /take prescribed medicine/gi,
    te: 'వైద్యులు సూచించిన మందులు',
    ta: 'மருத்துவர் பரிந்துரைத்த மருந்துகளை',
    hi: 'डॉक्टर द्वारा बताई गई दवाइयाँ',
  },
  {
    en: /take rest|rest well|bed rest/gi,
    te: 'తగినంత విశ్రాంతి తీసుకోండి',
    ta: 'நன்றாக ஓய்வு எடுக்கவும்',
    hi: 'पर्याप्त आराम करें',
  },
  {
    en: /drink plenty of water|stay hydrated|drink warm water/gi,
    te: 'ఎక్కువగా గోరువెచ్చని నీరు త్రాగండి',
    ta: 'நிறைய வெதுவெதுப்பான தண்ணீர் குடிக்கவும்',
    hi: 'पर्याप्त गुनगुना पानी पिएं',
  },
  {
    en: /after food|after meals/gi,
    te: 'భోజనం తర్వాత వేసుకోండి',
    ta: 'உணவுக்குப் பிறகு எடுத்துக்கொள்ளவும்',
    hi: 'भोजन के बाद लें',
  },
  {
    en: /before food|empty stomach/gi,
    te: 'భోజనానికి ముందు వేసుకోండి',
    ta: 'உணவுக்கு முன் எடுத்துக்கொள்ளவும்',
    hi: 'भोजन से पहले लें',
  },
  {
    en: /twice a day|two times a day/gi,
    te: 'రోజుకు రెండుసార్లు',
    ta: 'ஒரு நாளைக்கு இரண்டு முறை',
    hi: 'दिन में दो बार',
  },
  {
    en: /three times a day|thrice a day/gi,
    te: 'రోజుకు మూడుసార్లు',
    ta: 'ஒரு நாளைக்கு மூன்று முறை',
    hi: 'दिन में तीन बार',
  },
  {
    en: /avoid cold food|avoid oily food/gi,
    te: 'చల్లని మరియు నూనె పదార్థాలు తినకండి',
    ta: 'குளிர்ச்சியான மற்றும் எண்ணெய் உணவுகளைத் தவிர்க்கவும்',
    hi: 'ठंडा और तैलीय भोजन न करें',
  },
  {
    en: /visit again if fever persists|come back if symptoms worsen/gi,
    te: 'జ్వరం తగ్గకపోతే లేదా లక్షణాలు పెరిగితే మళ్లీ ఆసుపత్రికి రండి',
    ta: 'காய்ச்சல் தொடர்ந்தால் மீண்டும் வரவும்',
    hi: 'बुखार न उतरे या लक्षण बढ़ें तो दोबारा आएं',
  },
  {
    en: /monitor temperature/gi,
    te: 'జ్వరాన్ని తరచుగా కొలవండి',
    ta: 'காய்ச்சலை தொடர்ந்து கவனிக்கவும்',
    hi: 'बुखार की नियमित जांच करें',
  },
  {
    en: /\band\b/gi,
    te: 'మరియు',
    ta: 'மற்றும்',
    hi: 'और',
  },
];

function translateTextDemo(text: string, targetLang: Language): { translated: string; ambiguous: boolean } {
  if (!text.trim()) return { translated: '', ambiguous: false };
  if (targetLang === 'en') return { translated: text, ambiguous: false };

  let result = text;
  let matchedAny = false;

  for (const item of PHRASE_MAP) {
    if (item.en.test(result)) {
      matchedAny = true;
      const replacement = targetLang === 'te' ? item.te : targetLang === 'ta' ? item.ta : item.hi;
      result = result.replace(item.en, replacement);
    }
  }

  // If no phrases matched, preserve original English text and flag for doctor verification
  if (!matchedAny) {
    const prefixMap: Record<Language, string> = {
      te: '[డెమో అనువాదం – డాక్టర్ నిర్ధారణ అవసరం] ',
      ta: '[டெமோ மொழிபெயர்ப்பு – மருத்துவர் சரிபார்ப்பு தேவை] ',
      hi: '[डेमो अनुवाद – डॉक्टर सत्यापन आवश्यक] ',
      en: '',
    };
    return {
      translated: `${prefixMap[targetLang]}${text}`,
      ambiguous: true,
    };
  }

  return { translated: result, ambiguous: false };
}

export const TranslationService = {
  translateDoctorInstructions(
    instructions: string,
    precautions: string,
    notes: string
  ): DoctorResponse['translations'] {
    const langs: Language[] = ['te', 'ta', 'hi', 'en'];
    const output = {} as DoctorResponse['translations'];

    for (const lang of langs) {
      const inst = translateTextDemo(instructions, lang);
      const prec = translateTextDemo(precautions, lang);
      const nts = translateTextDemo(notes, lang);
      output[lang] = {
        instructions: inst.translated,
        precautions: prec.translated,
        notes: nts.translated,
        isMockTranslation: lang !== 'en',
        ambiguousFlag: inst.ambiguous || prec.ambiguous,
      };
    }

    return output;
  },
};
