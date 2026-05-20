import React, { useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle as SvgCircle } from 'react-native-svg';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { getCategory } from '../data/mockData';

function Sparkline({ data, color, width = 300, height = 90 }) {
  const p = 8;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = p + (i / (data.length - 1)) * (width - 2 * p);
    const y = height - p - ((v - min) / (max - min || 1)) * (height - 2 * p);
    return [x, y];
  });
  const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`).join(' ');
  const areaPath = `${linePath} L ${width - p} ${height - p} L ${p} ${height - p} Z`;
  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      <Path d={areaPath} fill={color} opacity={0.15} />
      <Path d={linePath} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((pt, i) => (
        <SvgCircle key={i} cx={pt[0]} cy={pt[1]} r={i === pts.length - 1 ? 5 : 2.5} fill={color} />
      ))}
    </Svg>
  );
}

function StatPill({ big, small }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statBig}>{big}</Text>
      <Text style={styles.statSmall}>{small}</Text>
    </View>
  );
}

function Note({ when, text }) {
  return (
    <View style={styles.note}>
      <Text style={styles.noteWhen}>{when}</Text>
      <Text style={styles.noteText}>{text}</Text>
    </View>
  );
}

export default function DetailScreen({ habit, onBack, onToggle }) {
  if (!habit) return null;
  const cat = getCategory(habit.category);

  // 5×7 mini heatmap (35 days)
  const seriesH = useMemo(() => {
    return Array.from({ length: 35 }, (_, i) => {
      const r = (habit.id.charCodeAt(1) * 911 + i * 47) % 100;
      return r > 22;
    });
  }, [habit.id]);
  const completedDays = seriesH.filter(Boolean).length;
  const consistency = Math.round((completedDays / 35) * 100);

  // Sparkline data
  const spark = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const r = (habit.id.charCodeAt(1) * 31 + i * 17) % 100;
    return 20 + r * 0.7;
  }), [habit.id]);

  const mockNotes = [
    { when: 'yesterday',   text: 'Felt unusually light — slept early.' },
    { when: '3 days ago',  text: 'Tried a different route through the park. Worth the detour.' },
    { when: 'last week',   text: 'Hard start, easy finish. The first 8 minutes are everything.' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Back */}
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backLabel}>Back</Text>
        </Pressable>

        {/* Hero card */}
        <View style={[styles.heroCard, { backgroundColor: cat.tint, borderColor: 'transparent' }]}>
          <View style={[styles.glyphCircle, { backgroundColor: cat.color }]}>
            <Text style={styles.glyphText}>{habit.glyph}</Text>
          </View>
          <View style={styles.heroInfo}>
            <Text style={[styles.heroMeta, { color: Colors.ink3 }]}>{cat.name} · {habit.frequency}</Text>
            <Text style={styles.heroName}>{habit.name}</Text>
            <View style={styles.heroChips}>
              <View style={[styles.streakChip, { backgroundColor: cat.color + '22' }]}>
                <Text style={[styles.streakChipText, { color: cat.color }]}>🔥 {habit.streak}-day streak</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>{completedDays}/35 last 5 weeks</Text>
              </View>
            </View>
          </View>
          <Pressable
            style={[styles.toggleBtn, habit.completedToday && styles.toggleBtnDone]}
            onPress={() => onToggle?.(habit)}
          >
            <Text style={[styles.toggleBtnText, habit.completedToday && styles.toggleBtnTextDone]}>
              {habit.completedToday ? '✕ Undo' : '✓ Done'}
            </Text>
          </Pressable>
        </View>

        {/* Mini heatmap */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Last 5 weeks</Text>
            <Text style={styles.cardMeta}>{consistency}% consistency</Text>
          </View>
          <View style={styles.heatmap}>
            {seriesH.map((d, i) => (
              <View
                key={i}
                style={[styles.heatCell, { backgroundColor: d ? cat.color : Colors.line }]}
              />
            ))}
          </View>
          <View style={styles.heatLabels}>
            <Text style={styles.heatLabel}>5 weeks ago</Text>
            <Text style={styles.heatLabel}>Today</Text>
          </View>
        </View>

        {/* Sparkline */}
        <View style={styles.card}>
          <Text style={[styles.cardTitle, { marginBottom: Space[3] }]}>Energy &amp; focus</Text>
          <Sparkline data={spark} color={cat.color} />
          <View style={styles.statRow}>
            <StatPill big="9:14" small="usual time" />
            <StatPill big="22m" small="avg duration" />
            <StatPill big={habit.streak >= 7 ? 'Mon' : 'Sat'} small="best day" />
          </View>
        </View>

        {/* Notes */}
        <View style={styles.card}>
          <Text style={[styles.cardTitle, { marginBottom: Space[4] }]}>Quick notes</Text>
          {mockNotes.map((n, i) => (
            <Note key={i} when={n.when} text={n.text} />
          ))}
        </View>

        <View style={{ height: Space[10] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Space[5] },

  backBtn: { flexDirection: 'row', alignItems: 'center', gap: Space[2], marginBottom: Space[5] },
  backArrow: { fontSize: 18, color: Colors.ink2 },
  backLabel: { fontSize: 14, fontWeight: '500', color: Colors.ink2 },

  heroCard: {
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    marginBottom: Space[3],
    gap: Space[3],
    ...Shadows.sm,
  },
  glyphCircle: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  glyphText: { fontSize: 38, lineHeight: 44 },
  heroInfo: { gap: 5 },
  heroMeta: { fontSize: 12, fontWeight: '500' },
  heroName: { fontFamily: 'Georgia', fontSize: 22, fontWeight: '400', color: Colors.ink, lineHeight: 28 },
  heroChips: { flexDirection: 'row', gap: Space[2], flexWrap: 'wrap', marginTop: 4 },
  streakChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  streakChipText: { fontSize: 12, fontWeight: '600' },
  chip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, backgroundColor: 'rgba(26,26,26,0.08)' },
  chipText: { fontSize: 12, color: Colors.ink2 },
  toggleBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: Space[5],
    paddingVertical: Space[2] + 2,
    borderRadius: Radius.sm,
    backgroundColor: Colors.ink,
  },
  toggleBtnDone: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.line },
  toggleBtnText: { fontSize: 14, fontWeight: '600', color: Colors.paper },
  toggleBtnTextDone: { color: Colors.ink2 },

  card: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    borderColor: Colors.line,
    marginBottom: Space[3],
    ...Shadows.sm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Space[4] },
  cardTitle: { ...Typography.headingSm, color: Colors.ink },
  cardMeta: { fontSize: 12, color: Colors.ink3 },

  heatmap: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  heatCell: { width: '12%', aspectRatio: 1, borderRadius: 6 },
  heatLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Space[3] },
  heatLabel: { fontSize: 11, color: Colors.ink3 },

  statRow: { flexDirection: 'row', gap: Space[3], marginTop: Space[4] },
  statPill: { flex: 1, backgroundColor: Colors.bg, borderRadius: Radius.sm, padding: Space[3], alignItems: 'center' },
  statBig: { fontFamily: 'Georgia', fontSize: 22, fontWeight: '400', color: Colors.ink },
  statSmall: { fontSize: 10, color: Colors.ink3, marginTop: 3, fontWeight: '600', letterSpacing: 0.4, textTransform: 'uppercase' },

  note: { paddingLeft: Space[3], borderLeftWidth: 2, borderLeftColor: Colors.line, marginBottom: Space[4] },
  noteWhen: { fontSize: 10, color: Colors.ink3, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 3 },
  noteText: { fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 14, color: Colors.ink, lineHeight: 20 },
});
