import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path, Circle } from 'react-native-svg';

import SignInScreen from './src/screens/SignInScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import TodayScreen from './src/screens/TodayScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import StatsScreen from './src/screens/StatsScreen';
import AchievementsScreen from './src/screens/AchievementsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import DetailScreen from './src/screens/DetailScreen';
import AddHabitModal from './src/components/AddHabitModal';

import { Colors, Space, Radius, Shadows } from './src/tokens';
import { HABITS } from './src/data/mockData';

// ─── Tab bar icons (minimal SVG) ─────────────────────────────────────────────
function HomeIcon({ active }) {
  const c = active ? Colors.ink : Colors.ink4;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
        stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
      <Path d="M9 21V12h6v9" stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
    </Svg>
  );
}
function CalIcon({ active }) {
  const c = active ? Colors.ink : Colors.ink4;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6z"
        stroke={c} strokeWidth={active ? 2 : 1.6} />
      <Path d="M8 2v4M16 2v4M3 10h18" stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
    </Svg>
  );
}
function ChartIcon({ active }) {
  const c = active ? Colors.ink : Colors.ink4;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M4 20V8M9 20V4M14 20v-7M19 20v-11" stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
    </Svg>
  );
}
function TrophyIcon({ active }) {
  const c = active ? Colors.ink : Colors.ink4;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M8 21h8M12 17v4M6 3H4a2 2 0 000 4c0 2 1.5 4 3 5M18 3h2a2 2 0 010 4c0 2-1.5 4-3 5"
        stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
      <Path d="M6 3h12v8a6 6 0 01-12 0V3z"
        stroke={c} strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
    </Svg>
  );
}
function GearIcon({ active }) {
  const c = active ? Colors.ink : Colors.ink4;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={3} stroke={c} strokeWidth={active ? 2 : 1.6} />
      <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        stroke={c} strokeWidth={active ? 2 : 1.6} />
    </Svg>
  );
}

const TABS = [
  { id: 'today',        label: 'Today',    Icon: HomeIcon },
  { id: 'calendar',     label: 'Calendar', Icon: CalIcon },
  { id: 'stats',        label: 'Stats',    Icon: ChartIcon },
  { id: 'achievements', label: 'Medals',   Icon: TrophyIcon },
  { id: 'settings',     label: 'Settings', Icon: GearIcon },
];

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [userName, setUserName] = useState('Aryan');
  const [activeTab, setActiveTab] = useState('today');
  const [habits, setHabits] = useState(HABITS);
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [showAddHabit, setShowAddHabit] = useState(false);

  function handleSignIn({ name }) {
    setUserName(name || 'Aryan');
    setIsSignedIn(true);
  }

  function handleOnboardingFinish({ name }) {
    if (name) setUserName(name);
    setShowOnboarding(false);
  }

  function handleSignOut() {
    setIsSignedIn(false);
    setShowOnboarding(true);
    setSelectedHabit(null);
    setActiveTab('today');
  }

  function toggleHabit(habit) {
    const wasCompleted = habits.find(h => h.id === habit.id)?.completedToday;
    setHabits(prev => prev.map(h =>
      h.id === habit.id
        ? { ...h, completedToday: !wasCompleted, streak: !wasCompleted ? h.streak + 1 : Math.max(0, h.streak - 1) }
        : h
    ));
  }

  function createHabit(newHabit) {
    setHabits(prev => [newHabit, ...prev]);
  }

  // ── Auth gates ──
  if (!isSignedIn) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <SignInScreen onSignIn={handleSignIn} />
      </SafeAreaProvider>
    );
  }

  if (showOnboarding) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <OnboardingScreen onFinish={handleOnboardingFinish} />
      </SafeAreaProvider>
    );
  }

  // ── Detail view overlay ──
  if (selectedHabit) {
    const liveHabit = habits.find(h => h.id === selectedHabit.id) || selectedHabit;
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <DetailScreen
          habit={liveHabit}
          onBack={() => setSelectedHabit(null)}
          onToggle={toggleHabit}
        />
      </SafeAreaProvider>
    );
  }

  // ── Main tab shell ──
  function renderScreen() {
    switch (activeTab) {
      case 'today':
        return <TodayScreen habits={habits} onToggle={toggleHabit} onOpen={setSelectedHabit} userName={userName} />;
      case 'calendar':
        return <CalendarScreen />;
      case 'stats':
        return <StatsScreen habits={habits} />;
      case 'achievements':
        return <AchievementsScreen />;
      case 'settings':
        return <SettingsScreen onSignOut={handleSignOut} userName={userName} />;
      default:
        return null;
    }
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={styles.root}>
        <View style={styles.screenWrap}>
          {renderScreen()}
        </View>

        {/* FAB — only on Today tab */}
        {activeTab === 'today' && (
          <Pressable style={styles.fab} onPress={() => setShowAddHabit(true)}>
            <Text style={styles.fabText}>+</Text>
          </Pressable>
        )}

        {/* Tab bar */}
        <View style={styles.tabBar}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <Pressable key={tab.id} style={styles.tabItem} onPress={() => setActiveTab(tab.id)}>
                {isActive && <View style={styles.tabIndicator} />}
                <tab.Icon active={isActive} />
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <AddHabitModal
        visible={showAddHabit}
        onClose={() => setShowAddHabit(false)}
        onCreate={createHabit}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  screenWrap: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 90 : 72,
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: Radius.full,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    ...Shadows.lg,
  },
  fabText: {
    color: Colors.paper,
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
    marginTop: -2,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.paper,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingHorizontal: 4,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    ...Shadows.lg,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    position: 'relative',
    paddingTop: 4,
  },
  tabIndicator: {
    position: 'absolute',
    top: -10,
    width: 24,
    height: 3,
    backgroundColor: Colors.ink,
    borderRadius: Radius.full,
  },
  tabLabel: {
    fontSize: 9.5,
    fontWeight: '500',
    color: Colors.ink4,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: Colors.ink,
    fontWeight: '700',
  },
});
