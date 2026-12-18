import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DailyQuoteScreen } from '../features/daily-quote/DailyQuoteScreen';
import { BrowseScreen } from '../features/browse/BrowseScreen';
import { FavouritesScreen } from '../features/favourites/FavouritesScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import { useTheme } from '../theme';
import { useTranslation } from '../i18n';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

/** Builds a tab-bar icon renderer for an emoji glyph. */
const icon = (emoji: string) => {
  const TabIcon = ({ focused }: { focused: boolean }) => (
    <Text style={[styles.tabIcon, focused ? styles.focused : styles.blurred]}>{emoji}</Text>
  );
  TabIcon.displayName = `TabIcon(${emoji})`;
  return TabIcon;
};

export const AppNavigator: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.primary },
        headerTintColor: theme.colors.onPrimary,
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textLight,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: 60,
          paddingTop: 6,
          paddingBottom: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}>
      <Tab.Screen
        name="DailyQuote"
        component={DailyQuoteScreen}
        options={{
          headerTitle: t('nav.daily'),
          tabBarLabel: t('tab.quote'),
          tabBarIcon: icon('📖'),
        }}
      />
      <Tab.Screen
        name="Browse"
        component={BrowseScreen}
        options={{
          headerTitle: t('nav.browse'),
          tabBarLabel: t('tab.browse'),
          tabBarIcon: icon('📜'),
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          headerTitle: t('nav.favorites'),
          tabBarLabel: t('tab.favorites'),
          tabBarIcon: icon('♥'),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerTitle: t('nav.settings'),
          tabBarLabel: t('tab.settings'),
          tabBarIcon: icon('⚙️'),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabIcon: {
    fontSize: 20,
  },
  focused: {
    opacity: 1,
  },
  blurred: {
    opacity: 0.5,
  },
});
