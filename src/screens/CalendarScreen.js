import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { CATEGORIES, buildHeatmap } from '../data/mockData';

const LEVEL_COLORS = [
  '#e6e3dc',  // 0 — empty
  '#f0c9b8',  // 1
  '#e49f80',  // 2
  '#d97757',  // 3 — accent mid
  '#c56a48',  // 4 — accent dark
];

const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
const MONTH_LABELS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
const MONTH_STATS = [
  { month: 'March', count: 26, pct: 84 },
  { month: 'April', count: 24, pct: 80 },
  { month: 'May',   count: 11, pct: 73 },
];

export default function CalendarScreen() {
  const [catFilter, setCatFilter] = useState('all');

  const cells = useMemo(
    () => buildHeatmap(catFilter === 'all' ? 7 : catFilter.charCodeAt(0)),
    [catFilter]
  );

  // Group into 26 weeks (each: 7 days)
  const weeks = useMemo(() => {
    const result = [];
    for (let w = 0; w < 26; w++) {
      result.push(cells.slice(w * 7, w * 7 + 7));
    }
    return result;
  }, [cells]);

  const totalActive = cells.filter(c => c > 0).length;
  const perfectDays = cells.filter(c => c >= 4).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Half-year heatmap</Text>
          <Text style={styles.heading}>Six months, <Text style={styles.headingItalic}>at a glance</Text>.</Text>
          <Text style={styles.sub}>Every cell is a day. The darker the cell, the deeper the day.</Text>
        </View>

        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chips}>
          <Pressable style={[styles.chip, catFilter === 'all' && styles.chipActive]} onPress={() => setCatFilter('all')}>
            <Text style={[styles.chipText, catFilter === 'all' && styles.chipTextActive]}>All habits</Text>
          </Pressable>
          {CATEGORIES.map(c => (
            <Pressable key={c.id} style={[styles.chip, catFilter === c.id && styles.chipActive]} onPress={() => setCatFilter(c.id)}>
              <View style={[styles.chipDot, { backgroundColor: c.color }]} />
              <Text style={[styles.chipText, catFilter === c.id && styles.chipTextActive]}>{c.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Heatmap card */}
        <View style={styles.card}>
          {/* Month labels */}
          <View style={styles.monthRow}>
            {MONTH_LABELS.map((m, i) => (
              <Text key={i} style={styles.monthLabel}>{m}</Text>
            ))}
          </View>

          <View style={styles.gridWrap}>
            {/* Day labels */}
            <View style={styles.dayLabels}>
              {DAY_LABELS.map((d, i) => (
                <Text key={i} style={styles.dayLabel}>{d}</Text>
              ))}
            </View>

            {/* Grid: 26 columns (weeks) × 7 rows (days) */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.grid}>
                {weeks.map((week, wi) => (
                  <View key={wi} style={styles.weekCol}>
                    {week.map((lvl, di) => (
                      <View
                        key={di}
                        style={[styles.cell, { backgroundColor: LEVEL_COLORS[lvl] }]}
                      />
                    ))}
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <Text style={styles.legendStat}>{totalActive} active · {perfectDays} perfect days</Text>
            <View style={styles.legendScale}>
              <Text style={styles.legendLabel}>less</Text>
              {LEVEL_COLORS.map((c, i) => (
                <View key={i} style={[styles.legendCell, { backgroundColor: c }]} />
              ))}
              <Text style={styles.legendLabel}>more</Text>
            </View>
          </View>
        </View>

        {/* Monthly breakdown */}
        <View style={styles.monthGrid}>
          {MONTH_STATS.map(m => (
            <View key={m.month} style={[styles.card, styles.monthCard]}>
              <View style={styles.monthTop}>
                <Text style={styles.monthName}>{m.month}</Text>
                <Text style={styles.monthPct}>{m.pct}% consistent</Text>
              </View>
              <Text style={styles.monthCount}>
                {m.count}<Text style={styles.monthCountSub}> days</Text>
              </Text>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${m.pct}%` }]} />
              </View>
            </View>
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

  header: { marginBottom: Space[6] },
  eyebrow: { ...Typography.eyebrow, color: Colors.ink3, marginBottom: Space[1] },
  heading: { fontFamily: 'Georgia', fontSize: 28, fontWeight: '400', color: Colors.ink, lineHeight: 34, letterSpacing: -0.5 },
  headingItalic: { fontStyle: 'italic', color: Colors.accent2 },
  sub: { ...Typography.bodySm, color: Colors.ink3, marginTop: 6 },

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

  card: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    borderColor: Colors.line,
    marginBottom: Space[3],
    ...Shadows.sm,
  },

  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Space[2],
    paddingLeft: 36,
  },
  monthLabel: { fontSize: 11, color: Colors.ink3, flex: 1 },

  gridWrap: { flexDirection: 'row' },
  dayLabels: { width: 34, gap: 4, paddingTop: 2 },
  dayLabel: { height: 14, fontSize: 10, color: Colors.ink3, lineHeight: 14 },

  grid: { flexDirection: 'row', gap: 4 },
  weekCol: { gap: 4 },
  cell: { width: 14, height: 14, borderRadius: 3 },

  legend: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Space[4] },
  legendStat: { fontSize: 12, color: Colors.ink3 },
  legendScale: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  legendCell: { width: 12, height: 12, borderRadius: 2 },
  legendLabel: { fontSize: 11, color: Colors.ink3 },

  monthGrid: { gap: Space[3] },
  monthCard: { flex: 1 },
  monthTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: Space[2] },
  monthName: { fontSize: 16, fontWeight: '700', color: Colors.ink },
  monthPct: { fontSize: 11, color: Colors.ink3 },
  monthCount: { fontFamily: 'Georgia', fontSize: 40, fontWeight: '400', color: Colors.ink, lineHeight: 44, marginBottom: Space[3] },
  monthCountSub: { fontFamily: undefined, fontSize: 16, color: Colors.ink3 },
  barTrack: { height: 5, backgroundColor: Colors.line, borderRadius: Radius.full, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: Colors.accent, borderRadius: Radius.full },
});
