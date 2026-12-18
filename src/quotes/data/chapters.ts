import type { LanguageCode } from '../../i18n/types';

/**
 * Canonical catalogue of the Gita's eighteen chapters.
 *
 * Names live here rather than in the UI dictionaries because they are content,
 * not chrome: they will still be needed when verses arrive from a remote
 * source, and they are looked up by number rather than interpolated as a
 * template. English uses the traditional yoga titles, which is how the chapters
 * are known worldwide; Indian-language names are the same titles in script.
 *
 * `verseCount` is the standard recension (700 verses). The browse list still
 * counts from whatever is actually loaded, so a partial corpus does not lie.
 */
export interface ChapterMeta {
  number: number;
  verseCount: number;
  names: Record<LanguageCode, string>;
}

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    number: 1,
    verseCount: 47,
    names: {
      en: 'Arjuna Vishada Yoga',
      hi: 'अर्जुन विषाद योग',
      te: 'అర్జున విషాద యోగం',
      ta: 'அர்ஜுன விஷாத யோகம்',
      kn: 'ಅರ್ಜುನ ವಿಷಾದ ಯೋಗ',
      ml: 'അർജുന വിഷാദ യോഗം',
      mr: 'अर्जुन विषाद योग',
      gu: 'અર્જુન વિષાદ યોગ',
    },
  },
  {
    number: 2,
    verseCount: 72,
    names: {
      en: 'Sankhya Yoga',
      hi: 'सांख्य योग',
      te: 'సాంఖ్య యోగం',
      ta: 'சாங்கிய யோகம்',
      kn: 'ಸಾಂಖ್ಯ ಯೋಗ',
      ml: 'സാംഖ്യ യോഗം',
      mr: 'सांख्य योग',
      gu: 'સાંખ્ય યોગ',
    },
  },
  {
    number: 3,
    verseCount: 43,
    names: {
      en: 'Karma Yoga',
      hi: 'कर्म योग',
      te: 'కర్మ యోగం',
      ta: 'கர்ம யோகம்',
      kn: 'ಕರ್ಮ ಯೋಗ',
      ml: 'കർമ്മ യോഗം',
      mr: 'कर्म योग',
      gu: 'કર્મ યોગ',
    },
  },
  {
    number: 4,
    verseCount: 42,
    names: {
      en: 'Jnana Karma Sanyasa Yoga',
      hi: 'ज्ञानकर्मसंन्यास योग',
      te: 'జ్ఞానకర్మసన్యాస యోగం',
      ta: 'ஞானகர்மசந்நியாச யோகம்',
      kn: 'ಜ್ಞಾನಕರ್ಮಸಂನ್ಯಾಸ ಯೋಗ',
      ml: 'ജ്ഞാനകർമ്മസന്ന്യാസ യോഗം',
      mr: 'ज्ञानकर्मसंन्यास योग',
      gu: 'જ્ઞાનકર્મસંન્યાસ યોગ',
    },
  },
  {
    number: 5,
    verseCount: 29,
    names: {
      en: 'Karma Sanyasa Yoga',
      hi: 'कर्मसंन्यास योग',
      te: 'కర్మసన్యాస యోగం',
      ta: 'கர்மசந்நியாச யோகம்',
      kn: 'ಕರ್ಮಸಂನ್ಯಾಸ ಯೋಗ',
      ml: 'കർമ്മസന്ന്യാസ യോഗം',
      mr: 'कर्मसंन्यास योग',
      gu: 'કર્મસંન્યાસ યોગ',
    },
  },
  {
    number: 6,
    verseCount: 47,
    names: {
      en: 'Dhyana Yoga',
      hi: 'ध्यान योग',
      te: 'ధ్యాన యోగం',
      ta: 'தியான யோகம்',
      kn: 'ಧ್ಯಾನ ಯೋಗ',
      ml: 'ധ്യാന യോഗം',
      mr: 'ध्यान योग',
      gu: 'ધ્યાન યોગ',
    },
  },
  {
    number: 7,
    verseCount: 30,
    names: {
      en: 'Jnana Vijnana Yoga',
      hi: 'ज्ञानविज्ञान योग',
      te: 'జ్ఞానవిజ్ఞాన యోగం',
      ta: 'ஞானவிஞ்ஞான யோகம்',
      kn: 'ಜ್ಞಾನವಿಜ್ಞಾನ ಯೋಗ',
      ml: 'ജ്ഞാനവിജ്ഞാന യോഗം',
      mr: 'ज्ञानविज्ञान योग',
      gu: 'જ્ઞાનવિજ્ઞાન યોગ',
    },
  },
  {
    number: 8,
    verseCount: 28,
    names: {
      en: 'Akshara Brahma Yoga',
      hi: 'अक्षरब्रह्म योग',
      te: 'అక్షరబ్రహ్మ యోగం',
      ta: 'அக்ஷரபிரம்ம யோகம்',
      kn: 'ಅಕ್ಷರಬ್ರಹ್ಮ ಯೋಗ',
      ml: 'അക്ഷരബ്രഹ്മ യോഗം',
      mr: 'अक्षरब्रह्म योग',
      gu: 'અક્ષરબ્રહ્મ યોગ',
    },
  },
  {
    number: 9,
    verseCount: 34,
    names: {
      en: 'Raja Vidya Raja Guhya Yoga',
      hi: 'राजविद्याराजगुह्य योग',
      te: 'రాజవిద్యా రాజగుహ్య యోగం',
      ta: 'ராஜவித்யா ராஜகுஹ்ய யோகம்',
      kn: 'ರಾಜವಿದ್ಯಾ ರಾಜಗುಹ್ಯ ಯೋಗ',
      ml: 'രാജവിദ്യാ രാജഗുഹ്യ യോഗം',
      mr: 'राजविद्याराजगुह्य योग',
      gu: 'રાજવિદ્યા રાજગુહ્ય યોગ',
    },
  },
  {
    number: 10,
    verseCount: 42,
    names: {
      en: 'Vibhuti Yoga',
      hi: 'विभूति योग',
      te: 'విభూతి యోగం',
      ta: 'விபூதி யோகம்',
      kn: 'ವಿಭೂತಿ ಯೋಗ',
      ml: 'വിഭൂതി യോഗം',
      mr: 'विभूति योग',
      gu: 'વિભૂતિ યોગ',
    },
  },
  {
    number: 11,
    verseCount: 55,
    names: {
      en: 'Vishvarupa Darshana Yoga',
      hi: 'विश्वरूपदर्शन योग',
      te: 'విశ్వరూపదర్శన యోగం',
      ta: 'விஸ்வரூபதர்சன யோகம்',
      kn: 'ವಿಶ್ವರೂಪದರ್ಶನ ಯೋಗ',
      ml: 'വിശ്വരൂപദർശന യോഗം',
      mr: 'विश्वरूपदर्शन योग',
      gu: 'વિશ્વરૂપદર્શન યોગ',
    },
  },
  {
    number: 12,
    verseCount: 20,
    names: {
      en: 'Bhakti Yoga',
      hi: 'भक्ति योग',
      te: 'భక్తి యోగం',
      ta: 'பக்தி யோகம்',
      kn: 'ಭಕ್ತಿ ಯೋಗ',
      ml: 'ഭക്തി യോഗം',
      mr: 'भक्ति योग',
      gu: 'ભક્તિ યોગ',
    },
  },
  {
    number: 13,
    verseCount: 34,
    names: {
      en: 'Kshetra Kshetrajna Yoga',
      hi: 'क्षेत्रक्षेत्रज्ञविभाग योग',
      te: 'క్షేత్రక్షేత్రజ్ఞవిభాగ యోగం',
      ta: 'க்ஷேத்திர க்ஷேத்திரஜ்ஞ விபாக யோகம்',
      kn: 'ಕ್ಷೇತ್ರಕ್ಷೇತ್ರಜ್ಞವಿಭಾಗ ಯೋಗ',
      ml: 'ക്ഷേത്രക്ഷേത്രജ്ഞവിഭാഗ യോഗം',
      mr: 'क्षेत्रक्षेत्रज्ञविभाग योग',
      gu: 'ક્ષેત્રક્ષેત્રજ્ઞવિભાગ યોગ',
    },
  },
  {
    number: 14,
    verseCount: 27,
    names: {
      en: 'Gunatraya Vibhaga Yoga',
      hi: 'गुणत्रयविभाग योग',
      te: 'గుణత్రయవిభాగ యోగం',
      ta: 'குணத்ரய விபாக யோகம்',
      kn: 'ಗುಣತ್ರಯವಿಭಾಗ ಯೋಗ',
      ml: 'ഗുണത്രയവിഭാഗ യോഗം',
      mr: 'गुणत्रयविभाग योग',
      gu: 'ગુણત્રયવિભાગ યોગ',
    },
  },
  {
    number: 15,
    verseCount: 20,
    names: {
      en: 'Purushottama Yoga',
      hi: 'पुरुषोत्तम योग',
      te: 'పురుషోత్తమ యోగం',
      ta: 'புருஷோத்தம யோகம்',
      kn: 'ಪುರುಷೋತ್ತಮ ಯೋಗ',
      ml: 'പുരുഷോത്തമ യോഗം',
      mr: 'पुरुषोत्तम योग',
      gu: 'પુરુષોત્તમ યોગ',
    },
  },
  {
    number: 16,
    verseCount: 24,
    names: {
      en: 'Daivasura Sampad Yoga',
      hi: 'दैवासुरसंपद्विभाग योग',
      te: 'దైవాసురసంపద్విభాగ యోగం',
      ta: 'தைவாசுர சம்பத் விபாக யோகம்',
      kn: 'ದೈವಾಸುರಸಂಪದ್ವಿಭಾಗ ಯೋಗ',
      ml: 'ദൈവാസുരസമ്പദ്വിഭാഗ യോഗം',
      mr: 'दैवासुरसंपद्विभाग योग',
      gu: 'દૈવાસુરસંપદ્વિભાગ યોગ',
    },
  },
  {
    number: 17,
    verseCount: 28,
    names: {
      en: 'Shraddhatraya Yoga',
      hi: 'श्रद्धात्रयविभाग योग',
      te: 'శ్రద్ధాత్రయవిభాగ యోగం',
      ta: 'சிரத்தாத்ரய விபாக யோகம்',
      kn: 'ಶ್ರದ್ಧಾತ್ರಯವಿಭಾಗ ಯೋಗ',
      ml: 'ശ്രദ്ധാത്രയവിഭാഗ യോഗം',
      mr: 'श्रद्धात्रयविभाग योग',
      gu: 'શ્રદ્ધાત્રયવિભાગ યોગ',
    },
  },
  {
    number: 18,
    verseCount: 78,
    names: {
      en: 'Moksha Sanyasa Yoga',
      hi: 'मोक्षसंन्यास योग',
      te: 'మోక్షసన్యాస యోగం',
      ta: 'மோக்ஷ சந்நியாச யோகம்',
      kn: 'ಮೋಕ್ಷಸಂನ್ಯಾಸ ಯೋಗ',
      ml: 'മോക്ഷസന്ന്യാസ യോഗം',
      mr: 'मोक्षसंन्यास योग',
      gu: 'મોક્ષસંન્યાસ યોગ',
    },
  },
] as const;

const BY_NUMBER: Record<number, ChapterMeta> = CHAPTERS.reduce(
  (acc, chapter) => {
    acc[chapter.number] = chapter;
    return acc;
  },
  {} as Record<number, ChapterMeta>,
);

export const getChapter = (n: number): ChapterMeta | undefined => BY_NUMBER[n];

export const getChapterName = (n: number, language: LanguageCode): string => {
  const chapter = BY_NUMBER[n];
  if (!chapter) {
    return String(n);
  }
  return chapter.names[language] ?? chapter.names.en;
};
