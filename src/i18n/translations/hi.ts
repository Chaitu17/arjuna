import type { Dictionary } from './en';

/**
 * Hindi UI dictionary. Typed as a partial of the canonical English dictionary;
 * any omitted key falls back to English automatically.
 */
export const hi: Partial<Dictionary> = {
  'tab.quote': 'श्लोक',
  'tab.settings': 'सेटिंग्स',

  'nav.daily': 'दैनिक ज्ञान',
  'nav.settings': 'सेटिंग्स',

  'daily.dayBadge': 'दिन',
  'daily.of': '{total} में से',
  'daily.chapterVerse': 'अध्याय {chapter} · श्लोक {verse}',
  'daily.share': 'श्लोक साझा करें',
  'daily.loading': 'लोड हो रहा है…',
  'daily.error': 'आज का श्लोक लोड नहीं हो सका।',
  'daily.retry': 'पुनः प्रयास करें',
  'daily.footer': 'प्रतिदिन एक नया श्लोक',
  'daily.shareMessage':
    '📖 भगवद्गीता — अध्याय {chapter}, श्लोक {verse}\n\n"{text}"\n\n{sanskrit}\n\n🙏 अर्जुन ऐप से साझा',

  'settings.languageSection': 'भाषा',
  'settings.languageHint': 'अपनी पसंदीदा भाषा चुनें',
  'settings.appearance': 'रूप',
  'settings.theme.light': 'उजला',
  'settings.theme.dark': 'गहरा',
  'settings.theme.system': 'सिस्टम',
  'settings.about': 'परिचय',
  'settings.tagline': 'भगवद्गीता दैनिक श्लोक',
  'settings.version': 'संस्करण {version}',
  'settings.appInfo': 'ऐप जानकारी',
  'settings.appInfoText':
    'यह ऐप भगवद्गीता के कालातीत ज्ञान तक पहुँच प्रदान करता है। प्रतिदिन अपनी चुनी हुई भाषा में एक नया प्रेरणादायक श्लोक प्राप्त करें।',
  'settings.aboutQuotes': 'श्लोकों के बारे में',
  'settings.aboutQuotesText':
    'भगवद्गीता, जिसे प्रायः गीता कहा जाता है, 700 श्लोकों वाला हिंदू धर्मग्रंथ है जो भारतीय महाकाव्य महाभारत का भाग है। यह कुरुक्षेत्र के युद्धक्षेत्र में राजकुमार अर्जुन और उनके सारथी भगवान कृष्ण के बीच का संवाद है।',
  'settings.footer': 'आध्यात्मिक साधकों के लिए प्रेम से निर्मित',

  'opening.moment': 'ज्ञान का एक क्षण',
  'opening.awaiting': 'आज का श्लोक प्रतीक्षा कर रहा है',

  'error.title': 'कुछ गलत हो गया',
  'error.message': 'कृपया ऐप को पुनः प्रारंभ करें। यदि समस्या बनी रहे, तो पुनः इंस्टॉल करें।',

  'tab.browse': 'श्लोक',
  'tab.favorites': 'पसंदीदा',
  'nav.browse': 'सभी श्लोक',
  'nav.favorites': 'पसंदीदा',
  'browse.searchPlaceholder': 'श्लोक खोजें…',
  'browse.allChapters': 'सभी',
  'browse.allChaptersTitle': 'सभी अध्याय',
  'browse.chooseChapter': 'अध्याय चुनें',
  'browse.closePicker': 'बंद करें',
  'browse.chapterLabel': 'अध्याय {n}',
  'browse.citationChapter': 'अ',
  'browse.citationVerse': 'श्लो',
  'browse.noResults': 'कोई श्लोक नहीं मिला',
  'browse.noResultsHint': 'कोई और शब्द या अध्याय आज़माएँ',
  'browse.verseCount': '{count} श्लोक',
  'browse.chapterComingSoon': 'जल्द आ रहा है',
  'browse.chapterEmpty': 'यह अध्याय अभी ऐप में नहीं है',
  'browse.chapterEmptyHint': 'इसके श्लोक पूरी गीता के साथ आएंगे',
  'favorites.empty': 'अभी कोई पसंदीदा नहीं',
  'favorites.emptyHint': 'किसी भी श्लोक पर ♡ दबाएँ',
  'quote.addFavorite': 'पसंदीदा में जोड़ें',
  'quote.removeFavorite': 'पसंदीदा से हटाएँ',
};
