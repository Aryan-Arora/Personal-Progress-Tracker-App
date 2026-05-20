import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import ProgressRing from '../components/ProgressRing';
import HabitRow from '../components/HabitRow';
import BarRow from '../components/BarRow';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { CATEGORIES, WEEKLY_PROGRESS } from '../data/mockData';

const FILTERS = [
  { id: 'all',  label: 'All' },
  { id: 'todo', label: 'To do' },
  { id: 'done', label: 'Done' },
];

export default function TodayScreen({ habits, onToggle, onOpen, userName = 'Aryan' }) {
  const [filter, setFilter] = useState('all');

  const now = new Date();
  const hour = now.getHours();
  const greet = hour < 5 ? 'Still up' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : hour < 21 ? 'Good evening' : 'Late night';
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const doneToday = habits.filter(h => h.completedToday).length;
  const total = habits.length;
  const pct = total > 0 ? Math.round((doneToday / total) * 100) : 0;
  const longestStreak = Math.max(...habits.map(h => h.streak));
  const longestHabit = habits.find(h => h.streak === longestStreak);

  const visible = useMemo(() => {
    if (filter === 'all')  return habits;
    if (filter === 'todo') return habits.filter(h => !h.completedToday);
    if (filter === 'done') return habits.filter(h => h.completedToday);
    return habits.filter(h => h.category === filter);
  }, [habits, filter]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{date}</Text>
          <Text style={styles.heading}>{greet}, <Text style={styles.headingItalic}>{userName}</Text>.</Text>
          <Text style={styles.sub}>Four worlds. Eight habits. One quiet step at a time.</Text>
        </View>

        {/* ── Top row: ring + bars + streak card ── */}
        <View style={styles.topRow}>

          {/* Progress ring card */}
          <View style={[styles.card, styles.ringCard]}>
            <ProgressRing
              value={pct}
              size={100}
              stroke={9}
              color={Colors.accent}
              track={Colors.line}
              label={`${doneToday}/${total}`}
              sub="TODAY"
            />
            <View style={styles.ringInfo}>
              <Text style={styles.eyebrow}>Check-ins</Text>
              <Text style={styles.ringPct}>{pct}<Text style={styles.ringPctItalic}>%</Text></Text>
              <Text style={styles.ringCaption}>
                {doneToday >= total
                  ? 'Beautiful day.'
                  : `${total - doneToday} left to tend.`}
              </Text>
            </View>
          </View>

          {/* Weekly category bars */}
          <View style={[styles.card, styles.barsCard]}>
            <View style={styles.cardHeader}>
              <Text style={styles.eyebrow}>This week, by world</Text>
            </View>
            {WEEKLY_PROGRESS.map(b => (
              <BarRow key={b.label} label={b.label} pct={b.pct} color={b.color} />
            ))}
          </View>
        </View>

        {/* ── Streak card ── */}
        <LinearGradient colors={['#1a1a1a', '#2d2a24']} style={styles.streakCard}>
          <Text style={[styles.eyebrow, { color: Colors.ink4 }]}>Longest streak</Text>
          <Text style={styles.streakNum}>
            {longestStreak}<Text style={[styles.streakDot, { color: Colors.accent }]}>.</Text>
          </Text>
          <Text style={styles.streakSub}>days · {longestHabit?.name}</Text>
          <Text style={styles.streakCaption}>🔥 Don't break the chain.</Text>
        </LinearGradient>

        {/* ── Filter chips ── */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chips}>
          {FILTERS.map(f => (
            <Pressable key={f.id} style={[styles.chip, filter === f.id && styles.chipActive]} onPress={() => setFilter(f.id)}>
              <Text style={[styles.chipText, filter === f.id && styles.chipTextActive]}>{f.label}</Text>
            </Pressable>
          ))}
          <View style={styles.chipDivider} />
          {CATEGORIES.map(c => (
            <Pressable key={c.id} style={[styles.chip, filter === c.id && styles.chipActive]} onPress={() => setFilter(c.id)}>
              <View style={[styles.chipDot, { backgroundColor: c.color }]} />
              <Text style={[styles.chipText, filter === c.id && styles.chipTextActive]}>{c.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ── Habit list ── */}
        <View style={styles.list}>
          {visible.map(h => (
            <HabitRow key={h.id} habit={h} onToggle={onToggle} onOpen={onOpen} />
          ))}
          {visible.length === 0 && (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nothing in this bucket.</Text>
              <Text style={styles.emptySub}>Switch the filter, or plant a new habit.</Text>
            </View>
          )}
        </View>

        <View style={{ height: Space[10] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  content: { padding: Space[5] },

  header: { marginBottom: Space[6] },
  eyebrow: { ...Typography.eyebrow, color: Colors.ink3, marginBottom: Space[1] },
  heading: { fontFamily: 'Georgia', fontSize: 28, fontWeight: '400', color: Colors.ink, lineHeight: 34, letterSpacing: -0.5 },
  headingItalic: { fontStyle: 'italic', color: Colors.accent2 },
  sub: { ...Typography.bodySm, color: Colors.ink3, marginTop: 6 },

  topRow: { gap: Space[3], marginBottom: Space[3] },

  card: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    borderColor: Colors.line,
    ...Shadows.sm,
  },
  ringCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[4],
  },
  ringInfo: { flex: 1 },
  ringPct: { fontFamily: 'Georgia', fontSize: 36, fontWeight: '400', color: Colors.ink, lineHeight: 40 },
  ringPctItalic: { fontStyle: 'italic', color: Colors.accent2 },
  ringCaption: { ...Typography.bodySm, color: Colors.ink3, marginTop: 4 },

  barsCard: {},
  cardHeader: { marginBottom: Space[3] },

  streakCard: {
    borderRadius: Radius.md,
    padding: Space[5],
    marginBottom: Space[3],
    ...Shadows.md,
  },
  streakNum: { fontFamily: 'Georgia', fontSize: 56, fontWeight: '400', color: Colors.paper, lineHeight: 60, marginTop: 6 },
  streakDot: {},
  streakSub: { fontSize: 13, color: Colors.ink4, marginTop: 4 },
  streakCaption: { fontSize: 12, color: Colors.ink4, marginTop: Space[3] },

  chipScroll: { marginBottom: Space[4] },
  chips: { flexDirection: 'row', alignItems: 'center', gap: Space[2], paddingRight: Space[4] },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  chipActive: { backgroundColor: Colors.ink, borderColor: Colors.ink },
  chipText: { fontSize: 13, fontWeight: '500', color: Colors.ink2 },
  chipTextActive: { color: Colors.paper },
  chipDot: { width: 7, height: 7, borderRadius: Radius.full },
  chipDivider: { width: 1, height: 18, backgroundColor: Colors.line, marginHorizontal: 4 },

  list: { gap: 0 },

  empty: {
    alignItems: 'center',
    paddingVertical: Space[10],
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  emptyTitle: { ...Typography.headingMd, color: Colors.ink, marginBottom: 6 },
  emptySub: { ...Typography.bodySm, color: Colors.ink3 },
});
