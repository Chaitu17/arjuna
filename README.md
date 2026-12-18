# Arjuna - Bhagavad Gita Daily Quotes App

A lightweight, fast React Native app that delivers one Bhagavad Gita verse every day, with multi-language support, light/dark themes, and an architecture designed to swap local data for a backend with minimal change.

## Features

- **Daily Quote** - One deterministic, timezone-safe verse per day (same all day, changes at local midnight, works offline).
- **Multi-language** - UI and quote content are localized. Ships with English and Hindi; six more Indian languages (Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati) are wired in and fall back to English until their content is added.
- **Sanskrit Text** - Original Devanagari shloka alongside translations.
- **Light & Dark Mode** - Follows the system theme or a manual override.
- **Share** - Share the daily verse.
- **Persistent Preferences** - Language and theme are saved locally.
- **Cross-Platform** - iOS and Android.

## Tech Stack

- React Native 0.73 + TypeScript (strict)
- React Navigation (bottom tabs)
- Zustand + AsyncStorage (persisted user state only)
- Jest for unit tests

## Architecture

The codebase is organized feature-first with a clean separation between UI, domain, and data, plus cross-cutting i18n and theming layers.

```
src/
  app/            App root and provider composition
  navigation/     Bottom-tab navigator + typed params
  features/
    daily-quote/  DailyQuoteScreen + useDailyQuote hook
    settings/     SettingsScreen
    splash/       Lightweight splash screen
  quotes/
    domain/       Quote model, QuoteRepository/QuoteSource interfaces,
                  DefaultQuoteRepository, deterministic daily selection
    data/         LocalQuoteSource, RemoteQuoteSource (stub), QuoteProvider
    data/local/   Bundled verses (locale-agnostic)
  i18n/           LanguageCode, dictionaries, LocaleProvider, useTranslation
  theme/          Light/dark tokens, ThemeProvider, useTheme
  store/          settingsStore, favoritesStore (Zustand slices)
  services/       storage (typed AsyncStorage wrapper)
  components/     Shared UI (ErrorBoundary, LanguageSelector)
  config/         Runtime config + feature flags
  utils/          date, logger
```

### Quote data layer (swappable source)

The UI never touches hardcoded data. It depends only on the `QuoteRepository`
interface, resolved by `QuoteProvider` (the composition root):

```
UI / hooks  ->  QuoteRepository (interface)
                     ^
             DefaultQuoteRepository  ->  QuoteSource (interface)
                                              ^
                              LocalQuoteSource  |  RemoteQuoteSource (future)
```

Switching to a backend is a single change in `src/config/index.ts`
(`quoteSource: 'remote'` + `api.baseUrl`) once `RemoteQuoteSource` is
implemented - no screen, hook, or repository changes required.

### Daily quote logic

`useDailyQuote` resolves the verse of the day and persists `{ dateKey, quoteId }`:

- **Deterministic** - `selectDailyIndex(dayNumber, count)` uses a step coprime
  to the quote count, so `day -> index` is a bijection over each cycle: every
  verse appears exactly once before any repeats.
- **Timezone-safe** - the day number is derived from the device's local
  calendar day, so the quote flips at local midnight and is stable all day.
- **Offline & backend-ready** - the persisted cache means a future backend
  "Quote of the Day" is a drop-in swap while keeping identical offline behavior.

### Internationalization

- `LanguageCode` is a typed union; adding a language = adding a code + metadata
  in `src/i18n/types.ts` and (optionally) a dictionary.
- English is the canonical UI dictionary; other languages are partials that
  fall back per-key. Quote content falls back to English via `getQuoteText`.
- RTL is wired through `I18nManager` for future right-to-left languages.

### State management

Zustand is split into small persisted slices - `settingsStore` (language,
theme) and `favoritesStore` (ids). Only user-owned state is persisted; quote
content is owned by the quote layer and never duplicated into storage.

## Getting Started

### Prerequisites

- Node.js v18+
- Xcode (iOS) / Android Studio (Android)
- CocoaPods (iOS): `sudo gem install cocoapods`

### Installation

```bash
npm install
cd ios && pod install && cd ..   # iOS only
```

### Running

```bash
npm run ios       # iOS
npm run android   # Android
```

## Development

```bash
npm run lint        # ESLint
npm run lint:fix    # ESLint autofix
npm run format      # Prettier
npm run type-check  # tsc --noEmit
npm test            # Jest
```

## Adding content

- **A new quote**: add an entry to `src/quotes/data/local/quotes.ts`.
- **A new UI language**: add the code + metadata in `src/i18n/types.ts` and a
  dictionary in `src/i18n/translations/`.
- **A quote translation**: add a `translations[<lang>]` entry to any quote.

## Future backend API contract

The repository methods mirror the intended endpoints so `RemoteQuoteSource`
becomes a thin adapter:

| Repository method     | Endpoint                          |
| --------------------- | --------------------------------- |
| `getDailyQuote(date)` | `GET /quotes/daily?date=&lang=`   |
| `getByChapterVerse`   | `GET /quotes/{chapter}/{verse}`   |
| `getQuotesByChapter`  | `GET /quotes?chapter=&lang=`      |
| `getRandomQuote`      | `GET /quotes/random?lang=`        |
| `searchQuotes`        | `GET /quotes/search?q=&lang=`     |
| favourites (future)   | `GET/POST/DELETE /users/me/favourites` |

Suggested quote model:

```jsonc
{
  "id": "1",
  "chapter": 2,
  "verse": 47,
  "sanskrit": "…",
  "transliteration": "…",
  "translations": {
    "en": { "text": "…", "meaning": "…" },
    "hi": { "text": "…" }
  }
}
```

## Roadmap

- Favourites/bookmarks UI (store + feature flag already scaffolded)
- Chapter browsing, search UI
- Daily reminder notifications and home-screen widgets
- Verse audio and Sanskrit pronunciation
- Remote quote source + remote config / feature flags

---

**ॐ शान्तिः शान्तिः शान्तिः**
