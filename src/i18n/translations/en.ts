/**
 * Canonical English UI dictionary. Its keys define the full set of
 * translatable strings; every other language is typed as a partial of this and
 * falls back to English for any missing key.
 *
 * `{token}` placeholders are interpolated by the `t()` function.
 */
export const en = {
  'tab.quote': 'Quote',
  'tab.settings': 'Settings',

  'nav.daily': 'Daily Wisdom',
  'nav.settings': 'Settings',

  'daily.dayBadge': 'Day',
  'daily.of': 'of {total}',
  'daily.chapterVerse': 'Chapter {chapter} · Verse {verse}',
  'daily.share': 'Share Quote',
  'daily.loading': 'Loading…',
  'daily.error': 'Could not load today\u2019s quote.',
  'daily.retry': 'Try again',
  'daily.footer': 'A new quote appears every day',
  'daily.shareMessage':
    '📖 Bhagavad Gita — Chapter {chapter}, Verse {verse}\n\n"{text}"\n\n{sanskrit}\n\n🙏 Shared from Arjuna',

  'settings.languageSection': 'Language',
  'settings.languageHint': 'Choose your preferred language',
  'settings.appearance': 'Appearance',
  'settings.theme.light': 'Light',
  'settings.theme.dark': 'Dark',
  'settings.theme.system': 'System',
  'settings.about': 'About',
  'settings.tagline': 'Bhagavad Gita Daily Quotes',
  'settings.version': 'Version {version}',
  'settings.appInfo': 'App Information',
  'settings.appInfoText':
    'This app provides access to timeless wisdom from the Bhagavad Gita. Receive a new inspiring quote every day in your chosen language.',
  'settings.aboutQuotes': 'About the Quotes',
  'settings.aboutQuotesText':
    'The Bhagavad Gita, often referred to as the Gita, is a 700-verse Hindu scripture that is part of the Indian epic Mahabharata. It is a dialogue between Prince Arjuna and Lord Krishna, who serves as his charioteer on the battlefield of Kurukshetra.',
  'settings.footer': 'Built with love for spiritual seekers',

  'tab.browse': 'Browse',
  'tab.favorites': 'Favourites',

  'nav.browse': 'All Verses',
  'nav.favorites': 'Favourites',

  'browse.searchPlaceholder': 'Search verses…',
  'browse.allChapters': 'All',
  'browse.allChaptersTitle': 'All chapters',
  'browse.chooseChapter': 'Choose a chapter',
  'browse.closePicker': 'Close',
  'browse.chapterLabel': 'Chapter {n}',
  'browse.citationChapter': 'Ch',
  'browse.citationVerse': 'V',
  'browse.noResults': 'No verses found',
  'browse.noResultsHint': 'Try a different word or chapter',
  'browse.verseCount': '{count} verses',
  'browse.chapterComingSoon': 'Coming soon',
  'browse.chapterEmpty': 'This chapter is not in the app yet',
  'browse.chapterEmptyHint': 'Its verses will arrive with the full Gita',

  'favorites.empty': 'No favourites yet',
  'favorites.emptyHint': 'Tap ♡ on any verse to save it here',

  'quote.addFavorite': 'Add to favourites',
  'quote.removeFavorite': 'Remove from favourites',

  'opening.moment': 'A moment of wisdom',
  'opening.awaiting': "Today's verse awaits",

  'error.title': 'Something went wrong',
  'error.message': 'Please restart the app. If the problem persists, reinstall.',
} as const;

export type StringKey = keyof typeof en;
export type Dictionary = Record<StringKey, string>;
