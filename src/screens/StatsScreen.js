import React, { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle as SvgCircle, G } from 'react-native-svg';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { CATEGORIES, getCategory } from '../data/mockData';
import BarRow from '../components/BarRow';

// Simple donut chart using SVG
function DonutChart({ data, total, size = 140 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.38, innerR = size * 0.22;
  const stroke = r - innerR;
  const circumference = 2 * Math.PI * r;
  let cumulativePct = 0;
  const segments = data.map(d => {
    const pct = total > 0 ? d.val / total : 0;
    const offset = circumference * (1 - cumulativePct);
    const dashLen = circumference * pct;
    const gap = circumference - dashLen;
    cumulativePct += pct;
    return { ...d, dashLen, gap, offset };
  });
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {segments.map((s, i) => (
        <SvgCircle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={s.color}
          strokeWidth={stroke - 2}
          strokeDasharray={`${s.dashLen} ${s.gap}`}
          strokeDashoffset={s.offset}
          rotation="-90"
          origin={`${cx}, ${cy}`}
        />
      ))}
      {/* Inner white circle */}
      <SvgCircle cx={cx} cy={cy} r={innerR} fill={Colors.paper} />
    </Svg>
  );
}

export default function StatsScreen({ habits }) {
  const totalCheckIns = habits.reduce((a, h) => a + h.streak, 0);
  const longestStreak = Math.max(...habits.map(h => h.streak));

  // Weekly bar chart (last 12 weeks — deterministic)
  const weeks = useMemo(() => {
    let r = 51;
    return Array.from({ length: 12 }, () => {
      r = (r * 9301 + 49297) % 233280;
      return 30 + Math.round((r / 233280) * 60);
    });
  }, []);
  const maxWeek = Math.max(...weeks);

  // Category breakdown for donut
  const catTotals = useMemo(() => CATEGORIES.map(c => ({
    ...c,
    val: habits.filter(h => h.category === c.id).reduce((a, h) => a + h.streak, 0),
  })), [habits]);
  const totalCat = catTotals.reduce((a, x) => a + x.val, 0);

  // Top habits sorted by streak
  const topHabits = useMemo(
    () => [...habits].sort((a, b) => b.streak - a.streak).slice(0, 5),
    [habits]
  );

  const KPI = ({ big, small, accent }) => (
    <View style={[styles.kpiCard, styles.card]}>
      <Text style={[styles.kpiBig, accent && { color: Colors.accent }]}>{big}</Text>
      <Text style={styles.kpiSmall}>{small}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Long view</Text>
          <Text style={styles.heading}>The <Text style={styles.headingItalic}>shape</Text> of your year.</Text>
          <Text style={styles.sub}>Patterns become visible when you zoom out.</Text>
        </View>

        {/* KPI row */}
        <View style={styles.kpiRow}>
          <KPI big={totalCheckIns} small="Total check-ins" />
          <KPI big={longestStreak} small="Longest streak" accent />
          <KPI big="73%" small="6-month avg" />
          <KPI big={habits.length} small="Active habits" />
        </View>

        {/* Bar chart */}
        <View style={[styles.card, styles.chartCard]}>
          <View style={styles.chartHeader}>
            <Text style={styles.cardTitle}>Weekly check-ins · last 12 weeks</Text>
            <Text style={styles.chartTrend}>↗ trending up</Text>
          </View>
          <View style={styles.barChart}>
            {weeks.map((v, i) => {
              const isLast = i === weeks.length - 1;
              const barH = Math.max(4, Math.round((v / maxWeek) * 160));
              return (
                <View key={i} style={styles.barWrap}>
                  <View style={[
                    styles.bar,
                    { height: barH, backgroundColor: isLast ? Colors.accent : Colors.ink },
                  ]} />
                  <Text style={styles.barLabel}>W{i + 1}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Donut + breakdown */}
        <View style={[styles.card, styles.donutCard]}>
          <Text style={[styles.cardTitle, { marginBottom: Space[4] }]}>By world</Text>
          <View style={styles.donutRow}>
            <DonutChart data={catTotals} total={totalCat} />
            <View style={styles.donutLegend}>
              {catTotals.map(c => {
                const pct = totalCat > 0 ? Math.round((c.val / totalCat) * 100) : 0;
                return (
                  <View key={c.id} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: c.color }]} />
                    <Text style={styles.legendName}>{c.name}</Text>
                    <Text style={styles.legendPct}>{pct}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Top habits */}
        <View style={[styles.card]}>
          <Text style={[styles.cardTitle, { marginBottom: Space[4] }]}>Most consistent habits</Text>
          {topHabits.map(h => {
            const cat = getCategory(h.category);
            const pct = Math.min(100, Math.round((h.streak / h.target) * 100));
            return (
              <View key={h.id} style={styles.habitItem}>
                <View style={[styles.habitGlyph, { backgroundColor: cat.tint }]}>
                  <Text style={{ fontSize: 16, color: cat.color }}>{h.glyph}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.habitItemTop}>
                    <Text style={styles.habitItemName}>{h.name}</Text>
                    <Text style={styles.habitItemStreak}>🔥 {h.streak}</Text>
                  </View>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: cat.color }]} />
                  </View>
                </View>
              </View>
            );
          })}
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

  card: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    borderColor: Colors.line,
    marginBottom: Space[3],
    ...Shadows.sm,
  },
  cardTitle: { ...Typography.headingSm, color: Colors.ink },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Space[4] },
  chartTrend: { fontSize: 12, color: Colors.ink3 },

  kpiRow: { flexDirection: 'row', gap: Space[2], marginBottom: Space[3] },
  kpiCard: { flex: 1, alignItems: 'center', paddingVertical: Space[4] },
  kpiBig: { fontFamily: 'Georgia', fontSize: 28, fontWeight: '400', color: Colors.ink, lineHeight: 32 },
  kpiSmall: { fontSize: 10, color: Colors.ink3, marginTop: 4, textAlign: 'center', fontWeight: '500' },

  chartCard: {},
  barChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 5, height: 180 },
  barWrap: { flex: 1, alignItems: 'center', gap: 5 },
  bar: { width: '100%', borderRadius: 5, minHeight: 4 },
  barLabel: { fontSize: 9, color: Colors.ink4 },

  donutCard: {},
  donutRow: { flexDirection: 'row', alignItems: 'center', gap: Space[5] },
  donutLegend: { flex: 1, gap: Space[3] },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: Space[2] },
  legendDot: { width: 8, height: 8, borderRadius: Radius.full },
  legendName: { flex: 1, fontSize: 13, color: Colors.ink },
  legendPct: { fontSize: 12, color: Colors.ink3, fontWeight: '600' },

  habitItem: { flexDirection: 'row', alignItems: 'center', gap: Space[3], marginBottom: Space[3] },
  habitGlyph: { width: 36, height: 36, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  habitItemTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  habitItemName: { fontSize: 13, fontWeight: '500', color: Colors.ink },
  habitItemStreak: { fontSize: 12, color: Colors.ink3 },
  barTrack: { height: 4, backgroundColor: Colors.line, borderRadius: Radius.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: Radius.full },
});
