import { Language } from '@/types';

type TranslationDictionary = Record<string, Record<Language, string>>;

export const translations: TranslationDictionary = {
  // App Identity
  appName: {
    te: 'ఆరోగ్య మేసా',
    ta: 'ஆரோக்கிய மேசா',
    hi: 'आरोग्य मेसा',
    en: 'Aarogya Mesa',
  },
  appTagline: {
    te: 'మీ స్వరం, మీ ఆరోగ్యం',
    ta: 'உங்கள் குரல், உங்கள் ஆரோக்கியம்',
    hi: 'आपकी आवाज़, आपका स्वास्थ्य',
    en: 'Your Voice, Your Health',
  },
  heroSubtitle: {
    te: 'మీ ఆరోగ్య సమస్యలను మీ భాషలో చెప్పండి. డాక్టర్ సూచనలను సులభంగా అర్థం చేసుకోండి.',
    ta: 'உங்கள் உடல்நலப் பிரச்சினைகளை உங்கள் மொழியில் சொல்லுங்கள். மருத்துவரின் ஆலோசனையை எளிதாகப் புரிந்துகொள்ளுங்கள்.',
    hi: 'अपनी स्वास्थ्य समस्याएं अपनी भाषा में बताएं। डॉक्टर के निर्देश आसानी से समझें।',
    en: 'Speak your health concerns in your language. Understand doctor instructions clearly.',
  },

  // Navigation
  navHome: {
    te: 'హోమ్',
    ta: 'முகப்பு',
    hi: 'होम',
    en: 'Home',
  },
  navVoice: {
    te: 'మాట్లాడండి',
    ta: 'பேசுங்கள்',
    hi: 'बोलें',
    en: 'Voice',
  },
  navInfo: {
    te: 'నా సమాచారం',
    ta: 'என் தகவல்',
    hi: 'मेरी जानकारी',
    en: 'My Info',
  },
  navHistory: {
    te: 'చరిత్ర',
    ta: 'வரலாறு',
    hi: 'इतिहास',
    en: 'History',
  },
  navDoctor: {
    te: 'డాక్టర్',
    ta: 'மருத்துவர்',
    hi: 'डॉक्टर',
    en: 'Doctor',
  },
  navAdvice: {
    te: 'డాక్టర్ సూచనలు',
    ta: 'மருத்துவர் ஆலோசனை',
    hi: 'डॉक्टर की सलाह',
    en: "Doctor's Advice",
  },

  // Home Screen
  startSpeaking: {
    te: 'మాట్లాడటం ప్రారంభించండి',
    ta: 'பேசத் தொடங்குங்கள்',
    hi: 'बोलना शुरू करें',
    en: 'Start Speaking',
  },
  typeInstead: {
    te: 'బదులుగా టైప్ చేయండి',
    ta: 'பதிலாக தட்டச்சு செய்யவும்',
    hi: 'इसके बजाय टाइप करें',
    en: 'Type Instead',
  },
  myInformationCardDesc: {
    te: 'పేరు, వయస్సు, అలర్జీలు, మందులు',
    ta: 'பெயர், வயது, ஒவ்வாமை, மருந்துகள்',
    hi: 'नाम, उम्र, एलर्जी, दवाइयां',
    en: 'Name, age, allergies, medications',
  },
  historyCardDesc: {
    te: 'పాత సంభాషణలు మరియు సారాంశాలు',
    ta: 'பழைய உரையாடல்கள் மற்றும் சுருக்கங்கள்',
    hi: 'पिछली बातचीत और सारांश',
    en: 'Past conversations & summaries',
  },
  doctorAdviceCardDesc: {
    te: 'వైద్యుడి సూచనలు వినండి లేదా చదవండి',
    ta: 'மருத்துவரின் ஆலோசனையைக் கேளுங்கள்',
    hi: 'डॉक्टर के निर्देश सुनें या पढ़ें',
    en: 'Listen or read doctor instructions',
  },
  privacyNoticeHome: {
    te: 'గోప్యతా గమనిక: ఆడియో రికార్డింగ్ సేవ్ చేయబడదు. మీ సమాచారం ఈ పరికరంలో మాత్రమే స్థానికంగా (LocalStorage) భద్రపరచబడుతుంది.',
    ta: 'தனியுரிமை அறிவிப்பு: ஆடியோ பதிவு சேமிக்கப்படாது. உங்கள் தகவல் இந்த சாதனத்தில் மட்டுமே சேமிக்கப்படும்.',
    hi: 'गोपनीयता सूचना: ऑडियो रिकॉर्डिंग सहेजी नहीं जाती। आपकी जानकारी केवल इस डिवाइस में स्थानीय रूप से सहेजी जाती है।',
    en: 'Privacy Notice: Raw audio is never saved. Your data is stored locally on this device only (LocalStorage prototype).',
  },
  demoSectionTitle: {
    te: 'హ్యాకథాన్ డెమో మోడ్ (ఒక్క క్లిక్)',
    ta: 'ஹேக்கத்தான் டெமோ பயன்முறை',
    hi: 'हैकथॉन डेमो मोड',
    en: 'Hackathon Demo Mode (One-Click)',
  },
  normalDemoBtn: {
    te: 'సాధారణ రోగి డెమో',
    ta: 'சாதாரண நோயாளி டெமோ',
    hi: 'सामान्य रोगी डेमो',
    en: 'Normal Patient Demo',
  },
  emergencyDemoBtn: {
    te: 'అత్యవసర డెమో',
    ta: 'அவசரநிலை டெமோ',
    hi: 'आपातकालीन डेमो',
    en: 'Emergency Demo',
  },

  // Voice Assistant
  voiceAssistantTitle: {
    te: 'వాయిస్ సహాయకుడు',
    ta: 'குரல் உதவியாளர்',
    hi: 'वॉइस असिस्टेंट',
    en: 'Voice Assistant',
  },
  tapMicToSpeak: {
    te: 'మైక్ నొక్కి మీ సమస్యను చెప్పండి',
    ta: 'மைக்கை அழுத்தி உங்கள் பிரச்சினையைச் சொல்லுங்கள்',
    hi: 'माइक दबाएं और अपनी समस्या बताएं',
    en: 'Tap the mic and describe your symptoms',
  },
  listeningNow: {
    te: 'వింటోంది... స్పష్టంగా మాట్లాడండి',
    ta: 'கேட்கிறது... தெளிவாகப் பேசுங்கள்',
    hi: 'सुन रहा है... स्पष्ट बोलें',
    en: 'Listening... Please speak clearly',
  },
  stopListening: {
    te: 'ఆపండి',
    ta: 'நிறுத்து',
    hi: 'रोकें',
    en: 'Stop',
  },
  retrySpeaking: {
    te: 'మళ్లీ ప్రయత్నించండి',
    ta: 'மீண்டும் முயற்சிக்கவும்',
    hi: 'पुनः प्रयास करें',
    en: 'Retry',
  },
  speechNotSupported: {
    te: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి క్రింద టైప్ చేయండి.',
    ta: 'இந்த உலாவியில் குரல் அங்கீகாரம் ஆதரிக்கப்படவில்லை. கீழே தட்டச்சு செய்யவும்.',
    hi: 'इस ब्राउज़र में वॉइस पहचान समर्थित नहीं है। कृपया नीचे टाइप करें।',
    en: 'Browser speech recognition is not supported or unavailable. Please type below.',
  },
  patientStatementLabel: {
    te: 'రోగి చెప్పిన వివరాలు (అసలు వాక్యం)',
    ta: 'நோயாளி கூறியது (அசல் வாக்கியம்)',
    hi: 'रोगी का मूल कथन',
    en: 'Original Patient Statement',
  },
  editTranscript: {
    te: 'సవరించండి',
    ta: 'திருத்து',
    hi: 'संपादित करें',
    en: 'Edit',
  },
  analyzeSymptoms: {
    te: 'లక్షణాలను విశ్లేషించండి',
    ta: 'அறிகுறிகளை பகுப்பாய்வு செய்க',
    hi: 'लक्षणों का विश्लेषण करें',
    en: 'Analyze Symptoms',
  },
  extractedInfoLabel: {
    te: 'గుర్తించిన లక్షణాలు (కీవర్డ్ ప్రోటోటైప్)',
    ta: 'கண்டறியப்பட்ட அறிகுறிகள்',
    hi: 'पहचाने गए लक्षण',
    en: 'Extracted Symptoms (Keyword Prototype)',
  },
  prototypeBadge: {
    te: 'కీవర్డ్ ఆధారిత ప్రోటోటైప్ – వైద్య నిర్ధారణ కాదు',
    ta: 'முன்மாதிரி – மருத்துவ நோயறிதல் அல்ல',
    hi: 'प्रोटोटाइप – चिकित्सीय निदान नहीं',
    en: 'Keyword-based prototype – Not a medical diagnosis',
  },
  typePlaceholder: {
    te: 'ఉదా: నాకు రెండు రోజులుగా జ్వరం, తలనొప్పి, శరీరం నొప్పుతోంది.',
    ta: 'எ.கா: எனக்கு இரண்டு நாட்களாக காய்ச்சல், தலைவலி உள்ளது.',
    hi: 'उदा: मुझे दो दिनों से बुखार, सिरदर्द और शरीर में दर्द है।',
    en: 'e.g., I have had fever, headache, and body pain for two days.',
  },

  // Follow-up Agent
  followUpTitle: {
    te: 'అదనపు ప్రశ్నలు',
    ta: 'கூடுதல் கேள்விகள்',
    hi: 'अतिरिक्त प्रश्न',
    en: 'Follow-Up Questions',
  },
  skipQuestion: {
    te: 'దాటవేయండి (తెలియదు)',
    ta: 'தவிர் (தெரியாது)',
    hi: 'छोड़ें (पता नहीं)',
    en: 'Skip (Don’t know)',
  },
  submitAnswer: {
    te: 'జవాబు పంపండి',
    ta: 'பதிலைச் சமர்ப்பிக்கவும்',
    hi: 'उत्तर जमा करें',
    en: 'Submit Answer',
  },
  answerPlaceholder: {
    te: 'మీ జవాబు టైప్ చేయండి లేదా "తెలియదు" అని రాయండి...',
    ta: 'உங்கள் பதிலை தட்டச்சு செய்யவும்...',
    hi: 'अपना उत्तर टाइप करें...',
    en: 'Type your answer or "తెలియదు" / "Don\'t know"...',
  },
  generateSummaryBtn: {
    te: 'సారాంశం తయారు చేయండి',
    ta: 'சுருக்கத்தை உருவாக்கு',
    hi: 'सारांश बनाएं',
    en: 'Generate Bilingual Summary',
  },

  // Emergency
  emergencyTitle: {
    te: 'తక్షణ వైద్య సహాయం అవసరం!',
    ta: 'உடனடி மருத்துவ உதவி தேவை!',
    hi: 'तत्काल चिकित्सा सहायता आवश्यक!',
    en: 'IMMEDIATE MEDICAL ATTENTION NEEDED!',
  },
  emergencyDisclaimer: {
    te: 'గమనిక: ఇది కీవర్డ్ ఆధారిత ముందస్తు హెచ్చరిక మాత్రమే, వైద్య నిర్ధారణ కాదు.',
    ta: 'குறிப்பு: இது முக்கிய வார்த்தை அடிப்படையிலான எச்சரிக்கை மட்டுமே.',
    hi: 'नोट: यह केवल कीवर्ड-आधारित चेतावनी है, चिकित्सा निदान नहीं।',
    en: 'Precautionary keyword-based prototype alert — not a medically validated assessment.',
  },
  callEmergency: {
    te: '108 / అత్యవసర సేవలకు కాల్ చేయండి',
    ta: '108 / அவசர சேவைகளை அழைக்கவும்',
    hi: '108 / आपातकालीन सेवाओं को कॉल करें',
    en: 'Call Emergency Services (108 / 112)',
  },
  goNearestHospital: {
    te: 'దయచేసి వెంటనే సమీపంలోని ఆసుపత్రికి వెళ్లండి.',
    ta: 'உடனடியாக அருகிலுள்ள மருத்துவமனைக்குச் செல்லவும்.',
    hi: 'कृपया तुरंत नजदीकी अस्पताल जाएं।',
    en: 'Please visit the nearest hospital emergency room immediately.',
  },
  acknowledgeEmergency: {
    te: 'నేను అర్థం చేసుకున్నాను – హోమ్‌కు వెళ్లండి',
    ta: 'புரிந்தது – முகப்புக்குச் செல்',
    hi: 'मैं समझ गया – होम पर जाएं',
    en: 'I Understand – Return Home',
  },

  // Summary Fields
  summaryTitle: {
    te: 'ద్విభాషా ఆరోగ్య సారాంశం',
    ta: 'இருமொழி சுகாதார சுருக்கம்',
    hi: 'द्विभाषी स्वास्थ्य सारांश',
    en: 'Bilingual Health Summary',
  },
  teluguSummaryTab: {
    te: 'తెలుగు సారాంశం',
    ta: 'தெலுங்கு சுருக்கம்',
    hi: 'तेलुगु सारांश',
    en: 'Telugu Summary',
  },
  englishSummaryTab: {
    te: 'ఇంగ్లీష్ సారాంశం',
    ta: 'ஆங்கில சுருக்கம்',
    hi: 'अंग्रेजी सारांश',
    en: 'English Summary',
  },
  disclaimerMedical: {
    te: 'ఇది నిర్ధారణ కాదు. వైద్య సలహా కాదు.',
    ta: 'இது நோயறிதல் அல்ல. மருத்துவ ஆலோசனை அல்ல.',
    hi: 'यह निदान नहीं है। चिकित्सा सलाह नहीं है।',
    en: 'This is not a diagnosis. Not medical advice.',
  },
  approveAndSendDoctor: {
    te: 'ఆమోదించి డాక్టర్‌కు పంపండి',
    ta: 'அங்கீகரித்து மருத்துவருக்கு அனுப்பவும்',
    hi: 'स्वीकार करें और डॉक्टर को भेजें',
    en: 'Approve & Send to Doctor',
  },
  notProvided: {
    te: 'అందించలేదు',
    ta: 'வழங்கப்படவில்லை',
    hi: 'प्रदान नहीं किया गया',
    en: 'Not provided',
  },

  // Doctor Dashboard
  doctorDashboardTitle: {
    te: 'వైద్యుడి డ్యాష్‌బోర్డ్',
    ta: 'மருத்துவர் டாஷ்போர்டு',
    hi: 'डॉक्टर डैशबोर्ड',
    en: 'Doctor Dashboard',
  },
  doctorSimNotice: {
    te: 'హ్యాకథాన్ డెమో: ఇది అనుకరణ (Simulated) డాక్టర్ ఖాతా మాత్రమే. నిజమైన వైద్య నిపుణుల ఖాతా కాదు.',
    ta: 'ஹேக்கத்தான் டெமோ: இது உருவகப்படுத்தப்பட்ட மருத்துவர் கணக்கு மட்டுமே.',
    hi: 'हैकथॉन डेमो: यह एक सिम्युलेटेड डॉक्टर खाता है, सत्यापित चिकित्सा पेशेवर नहीं।',
    en: 'Hackathon Demo: Simulated doctor workflow. Not a verified medical professional.',
  },
  doctorRespondBtn: {
    te: 'రోగికి సూచనలు రాయండి',
    ta: 'நோயாளிக்கு ஆலோசனை எழுதுங்கள்',
    hi: 'रोगी को निर्देश लिखें',
    en: 'Write Instructions for Patient',
  },
  doctorApproveSendBtn: {
    te: 'ఆమోదించి రోగికి పంపండి',
    ta: 'அங்கீகரித்து நோயாளிக்கு அனுப்பவும்',
    hi: 'अनुमोदित करें और रोगी को भेजें',
    en: 'Approve & Share with Patient',
  },

  // Doctor Advice Screen
  doctorAdviceScreenTitle: {
    te: 'డాక్టర్ సూచనలు – Doctor\'s Advice',
    ta: 'மருத்துவர் ஆலோசனை – Doctor\'s Advice',
    hi: 'डॉक्टर की सलाह – Doctor\'s Advice',
    en: "డాక్టర్ సూచనలు – Doctor's Advice",
  },
  playVoice: {
    te: 'వాయిస్ వినండి',
    ta: 'குரலில் கேளுங்கள்',
    hi: 'आवाज़ सुनें',
    en: 'Play Voice',
  },
  replayVoice: {
    te: 'మళ్లీ వినండి',
    ta: 'மீண்டும் கேளுங்கள்',
    hi: 'फिर से सुनें',
    en: 'Replay',
  },
  pauseVoice: {
    te: 'ఆపండి (Pause)',
    ta: 'இடைநிறுத்து',
    hi: 'रोकें',
    en: 'Pause',
  },
  stopVoice: {
    te: 'పూర్తిగా ఆపండి',
    ta: 'நிறுத்து',
    hi: 'बंद करें',
    en: 'Stop',
  },
  copyText: {
    te: 'కాపీ చేయండి',
    ta: 'நகலெடு',
    hi: 'कॉपी करें',
    en: 'Copy',
  },
  downloadPdf: {
    te: 'PDF సేవ్ చేయండి',
    ta: 'PDF சேமிக்கவும்',
    hi: 'PDF सहेजें',
    en: 'Save PDF',
  },
  shareAdvice: {
    te: 'షేర్ చేయండి',
    ta: 'பகிர்',
    hi: 'शेयर करें',
    en: 'Share',
  },
  understandingQuestion: {
    te: 'డాక్టర్ చెప్పిన సూచనలు మీకు అర్థమయ్యాయా?',
    ta: 'மருத்துவர் கூறிய ஆலோசனைகள் உங்களுக்குப் புரிந்ததா?',
    hi: 'क्या आपको डॉक्टर के निर्देश समझ में आए?',
    en: 'Did you understand the doctor’s instructions?',
  },
  yesUnderstood: {
    te: 'అవును – నాకు అర్థమైంది',
    ta: 'ஆம் – புரிந்தது',
    hi: 'हाँ – मुझे समझ आ गया',
    en: 'Yes, I understood',
  },
  noNeedClarification: {
    te: 'కాదు – నాకు సందేహం ఉంది',
    ta: 'இல்லை – விளக்கம் தேவை',
    hi: 'नहीं – मुझे स्पष्टीकरण चाहिए',
    en: 'No, I need clarification',
  },

  // Profile
  profileTitle: {
    te: 'నా సమాచారం',
    ta: 'என் தகவல்',
    hi: 'मेरी जानकारी',
    en: 'My Information',
  },
  saveProfile: {
    te: 'సమాచారం సేవ్ చేయండి',
    ta: 'தகவலைச் சேமி',
    hi: 'जानकारी सहेजें',
    en: 'Save Information',
  },
  clearProfile: {
    te: 'సమాచారం తొలగించండి',
    ta: 'தகவலை அழி',
    hi: 'जानकारी हटाएं',
    en: 'Delete Information',
  },

  // History
  historyTitle: {
    te: 'సంభాషణ చరిత్ర',
    ta: 'உரையாடல் வரலாறு',
    hi: 'बातचीत का इतिहास',
    en: 'Conversation History',
  },
  deleteAll: {
    te: 'అన్నీ తొలగించండి',
    ta: 'அனைத்தையும் அழி',
    hi: 'सभी हटाएं',
    en: 'Delete All',
  },

  // Common
  save: {
    te: 'సేవ్ చేయండి',
    ta: 'சேமி',
    hi: 'सहेजें',
    en: 'Save',
  },
  cancel: {
    te: 'రద్దు చేయండి',
    ta: 'ரத்து செய்',
    hi: 'रद्द करें',
    en: 'Cancel',
  },
  confirm: {
    te: 'నిర్ధారించండి',
    ta: 'உறுதిప్పடுத்து',
    hi: 'पुष्टि करें',
    en: 'Confirm',
  },
  back: {
    te: 'వెనుకకు',
    ta: 'பின்',
    hi: 'वापस',
    en: 'Back',
  },
  delete: {
    te: 'తొలగించు',
    ta: 'அழி',
    hi: 'हटाएं',
    en: 'Delete',
  },

  // Hospital Dashboard Navigation
  navDashboard: {
    te: 'డ్యాష్‌బోర్డ్',
    ta: 'டாஷ்போர்டு',
    hi: 'डैशबोर्ड',
    en: 'Dashboard',
  },
  navPatients: {
    te: 'రోగులు',
    ta: 'நோயாளிகள்',
    hi: 'रोगी',
    en: 'Patients',
  },
  navDoctors: {
    te: 'డాక్టర్లు',
    ta: 'மருத்துவர்கள்',
    hi: 'डॉक्टर',
    en: 'Doctors',
  },
  navStaff: {
    te: 'স্টాఫ్',
    ta: 'ஜീവகர்கள்',
    hi: 'स्टाफ',
    en: 'Staff',
  },
  navReports: {
    te: 'అంచనాలు',
    ta: 'அறிக்கைகள்',
    hi: 'रिपोर्ट्स',
    en: 'Reports',
  },
  navSettings: {
    te: 'సెట్టింగ్స్',
    ta: 'அமைப்புகள்',
    hi: 'सेटिंग्स',
    en: 'Settings',
  },
  navDoctorDashboard: {
    te: 'విద్యుడు డ్యాష్‌బోర్డ్',
    ta: 'மருத்துவர் டாஷ்போர்டு',
    hi: 'डॉक्टर डैशबोर्ड',
    en: 'Doctor Dashboard',
  },
  navConsultationQueue: {
    te: 'পরামর্শfolgue',
    ta: 'ஆலோசனை வரிசை',
    hi: 'परामर्श कतार',
    en: 'Consultation Queue',
  },
  navMyPatients: {
    te: 'నా రోగులు',
    ta: 'என் நோயாளிகள்',
    hi: 'मेरे रोगी',
    en: 'My Patients',
  },
  navReceptionDashboard: {
    te: 'రిసెప్షన్ డ్యాష్‌బోర్డ్',
    ta: 'வரவேற்பு டாஷ்போர்டு',
    hi: 'रिसेप्शन डैशबोर्ड',
    en: 'Reception Dashboard',
  },
  navAppointments: {
    te: 'అపாயిన్‌మెంట్లు',
    ta: 'நியமனங்கள்',
    hi: 'अपॉइंटमेंट्स',
    en: 'Appointments',
  },
    navConsultations: {
    te: 'పరামర్శలు',
    ta: 'ஆலோசனைகள்',
    hi: 'परामर्श',
    en: 'Consultations',
  },
  navEmergency: {
    te: 'అత్యవసర పరిస్థితి',
    ta: 'அவசரநிலை',
    hi: 'आपातकाल',
    en: 'Emergency',
  },
  navNotifications: {
    te: 'నోటిఫికేషన్స్',
    ta: 'அறிவிப்புகள்',
    hi: 'सूचनाएं',
    en: 'Notifications',
  },
  currentRole: {
    te: 'ప్రస్తుత పాత్ర',
    ta: 'தற்போதைய பங்கு',
    hi: 'वर्तमान भूमिका',
    en: 'Current Role',
  },
  navLogout: {
    te: 'లాగ్ అవుట్',
    ta: 'வெளியேறு',
    hi: 'लॉग आउट',
    en: 'Logout',
  },
  navAdmin: {
    te: 'నిర్వాహకుడు',
    ta: 'நிர்வாகி',
    hi: 'प्रशासक',
    en: 'Administrator',
  },
  navReceptionist: {
    te: 'రిసెప్షనిస్ట్',
    ta: 'வரவேற்பாளர்',
    hi: 'रिसेप्शनिस्ट',
    en: 'Receptionist',
  },
  navPatient: {
    te: 'రోగి',
    ta: 'நோயாளி',
    hi: 'रोगी',
    en: 'Patient',
  },
  emergencyAlerts: {
    te: 'అత్యవసర హెచ్చరికలు',
    ta: 'அவசர எச்சரிக்கைகள்',
    hi: 'आपातकालीन चेतावनी',
    en: 'Emergency Alerts',
  },

  // Dashboard
  dashboardTitle: {
    te: 'అస్పతాల డ్యాష్‌బోర్డ్',
    ta: 'மருத்துவமனை டாஷ்போர்டு',
    hi: 'अस्पताल डैशबोर्ड',
    en: 'Hospital Dashboard',
  },
  dashboardSubtitle: {
    te: 'రోగులు, పరామర్శలు మరియు అత్యవసర హెచ్చరికల Wiesbaden',
    ta: 'நோயாளிகள், ஆலோசனைகள் மற்றும் அவசர எச்சரிக்கைகள்',
    hi: 'रोगी, परामर्श और आपातकालीन चेतावनी',
    en: 'Patients, consultations & emergency alerts overview',
  },
  registerPatient: {
    te: 'రోగిని నమోదు చేయండి',
    ta: 'நோயாளியை பதிவு செய்யவும்',
    hi: 'रोगी पंजीकृत करें',
    en: 'Register Patient',
  },
  newConsultation: {
    te: 'కొత్త పరామర్శ',
    ta: 'புது ஆலோசனை',
    hi: 'नया परामर्श',
    en: 'New Consultation',
  },
  viewPatients: {
    te: 'రోగులను చూడండి',
    ta: 'நோயாளிகளைப் பார்க்கவும்',
    hi: 'रोगी देखें',
    en: 'View Patients',
  },
  notifications: {
    te: 'నోటిఫికేషన్స్',
    ta: 'அறிவிப்புகள்',
    hi: 'सूचनाएं',
    en: 'Notifications',
  },
  statTotalPatients: {
    te: 'మొత్తం రోగులు',
    ta: 'மொத்த நோயாளிகள்',
    hi: 'कुल रोगी',
    en: 'Total Patients',
  },
  statTodaysConsultations: {
    te: 'ఈ రోజు పరామర్శలు',
    ta: 'இன்றைய ஆலோசனைகள்',
    hi: 'आज के परामर्श',
    en: "Today's Consultations",
  },
  statPendingReviews: {
    te: 'పెండింగ్ రివ్యూలు',
    ta: 'நிலுவイド போடப்பட்ட மதிப்பீடுகள்',
    hi: 'लंबित समीक्षाएं',
    en: 'Pending Reviews',
  },
  statCompleted: {
    te: 'పూర్తయిన పరామర్శలు',
    ta: 'முடிந்த ஆலோசனைகள்',
    hi: 'पूर्ण परामर्श',
    en: 'Completed',
  },
  statActive: {
    te: 'సక్రియ పరామర్శలు',
    ta: 'செயலில் உள்ள ஆலோசனைகள்',
    hi: 'सक्रिय परामर्श',
    en: 'Active',
  },
  statEmergencies: {
    te: 'అత్యవసర పరిస్థితులు',
    ta: 'அவசரநிலைகள்',
    hi: 'आपातकाल',
    en: 'Emergencies',
  },
  recentActivity: {
    te: 'చివరి రోగి செயలıml výkon',
    ta: 'சமீபத்திய நோயாளி செயல்பாடு',
    hi: 'हाल की रोगी गतिविधि',
    en: 'Recent Patient Activity',
  },
  pendingConsultations: {
    te: 'పెండింగ్ పరామర్శలు',
    ta: 'நிலுவையில் உள்ள ஆலோசனைகள்',
    hi: 'लंबित परामर्श',
    en: 'Pending Consultations',
  },
  quickActions: {
    te: 'త్వరిత പ്രവర్తనలు',
    ta: 'விரைவு செயல்பாடுகள்',
    hi: 'त्वरित कार्य',
    en: 'Quick Actions',
  },
  aiStatus: {
    te: 'AI స్థితి',
    ta: 'AI நிலை',
    hi: 'AI स्थिति',
    en: 'AI Status',
  },
  geminiStatus: {
    te: 'జెమిని స్థితి',
    ta: 'ஜெமினி நிலை',
    hi: 'जेमिनी स्थिति',
    en: 'Gemini Status',
  },
  model: {
    te: 'మోడల్',
    ta: 'மாதிரி',
    hi: 'मॉडल',
    en: 'Model',
  },
  fallbackMode: {
    te: 'ఫాల్‌బాక్ మోడ్',
    ta: 'உடனடி பயன்முறை',
    hi: 'फॉलबैक मोड',
    en: 'Fallback Mode',
  },
  configured: {
    te: 'విన్యాసం చేయబడింది',
    ta: 'அமைக்கப்பட்டுள்ளது',
    hi: 'कॉन्फ़िगर किया गया',
    en: 'Configured',
  },
  active: {
    te: 'సక్రియం',
    ta: 'செயலில்',
    hi: 'सक्रिय',
    en: 'Active',
  },
  high: {
    te: 'అధిక',
    ta: 'அதிகம்',
    hi: 'उच्च',
    en: 'High',
  },
  medium: {
    te: 'మధ్యస్థ',
    ta: 'மத்திய',
    hi: 'मध्यम',
    en: 'Medium',
  },
  review: {
    te: 'రివ్యూ',
    ta: 'மதிப்பீடு',
    hi: 'समीक्षा',
    en: 'Review',
  },
  noRecentActivity: {
    te: 'చివరి కార్యకలాపాలు లేవు',
    ta: 'சமீபத்திய செயல்பாடுகள் இல்லை',
    hi: 'कोई हाल की गतिविधि नहीं',
    en: 'No recent activity',
  },
  noPendingConsultations: {
    te: 'పెండింగ్ పరామర్శలు లేవు',
    ta: 'நிலுவிடப்பட்ட ஆலோசனைகள் இல்லை',
    hi: 'कोई लंबित परामर्श नहीं',
    en: 'No pending consultations',
  },
  noEmergencyAlerts: {
    te: 'అత్యవసర హెచ్చరికలు లేవు',
    ta: 'அவசர எச்சரிக்கைகள் இல்லை',
    hi: 'कोई आपातकालीन चेतावनी नहीं',
    en: 'No emergency alerts',
  },
  viewEmergencies: {
    te: 'అత్యవసర పరిస్థితులను చూడండి',
    ta: 'அவசரநிலைகளைப் பார்க்கவும்',
    hi: 'आपातकाल देखें',
    en: 'View Emergencies',
  },
  emergencyBannerText: {
    te: '{count} అత్యవసర హెచ్చరికలు అందుబాటులో ఉన్నాయి',
    ta: '{count} அவசர எச்சரிக்கைகள் ઉપলப்தம்',
    hi: '{count} आपातकालीन चेतावनी उपलब्ध',
    en: '{count} emergency alerts active',
  },
  demoDataNotice: {
    te: 'డెమో డేటా - వాస్తవ డేటా లేకపోవడం',
    ta: 'டெமோ தரவு - உண்மையான தரவு இல்லை',
    hi: 'डेमो डेटा - कोई वास्तविक डेटा नहीं',
    en: 'Demo data - no real data available',
  },
  demoDataNoticeFull: {
    te: 'డెమో మోడ్: ఇది అనుకరణ డేటావు. వాస్తవ రోగి డేటా కోసం GEMINI_API_KEYstawin ద్వారా ఒక రియల్ సెషన్ راన్ చేయండి.',
    ta: 'டெமோ பயன்முறை: இது ஒரு மாதிரி தரவு. உண்மையான நோயாளி தரவுக்கு, GEMINI_API_KEY மூலம் ஒரு உண்மையான സെഷൻ ரನ್ செய்யவும்.',
    hi: 'डेमो मोड: यह सिमुलेटेड डेटा है। वास्तविक रोगी डेटा के लिए, GEMINI_API_KEY के साथ एक रियल सेशन चलाएं।',
    en: 'Demo mode: This is simulated data. Run a real session with GEMINI_API_KEY configured for actual patient data.',
  },
};
