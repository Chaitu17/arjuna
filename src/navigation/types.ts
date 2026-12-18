export type TabParamList = {
  DailyQuote: undefined;
  Browse: undefined;
  Favourites: undefined;
  Settings: undefined;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends TabParamList {}
  }
}
