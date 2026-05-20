import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressRing from '../components/ProgressRing';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { ACHIEVEMENTS } from '../data/mockData';

// Convert hue to a color using HSL (approximating oklch from the prototype)
function hueToColor(hue, lightness = 68) {
  return `hsl(${hue}, 65%, ${lightness}%)`;
}

function AchievementBadge({ item }) {
  const color = hueToColor(item.hue);
  const locked = !item.unlocked;
  return (
    <View style={[styles.badge, locked && styles.badgeLocked]}>
      <View style={[styles.badgeCircle, { backgroundColor: locked ? Colors.line : color }]}>
        <Text style={[styles.badgeGlyph, { color: locked ? Colors.ink4 : '#fff' }]}>{item.glyph}</Text>
      </View>
      <Text style={[styles.badgeName, locked && styles.badgeNameLocked]}>{item.name}</Text>
      <Text style={styles.badgeDesc}>{item.desc}</Text>
      {locked && <Text style={styles.badgeLockTag}>Locked</Text>}
    </View>
  );
}

export default function AchievementsScreen() {
  const unlocked = ACHIEVEMENTS.filter(a => a.unlocked).length;
  const total = ACHIEVEMENTS.length;

  // "Next milestone" is the first locked one
  const nextUp = ACHIEVEMENTS.find(a => !a.unlocked);
  const daysAway = 53;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{unlocked} of {total} unlocked</Text>
          <Text style={styles.heading}>Quiet <Text style={styles.headingItalic}>milestones</Text>.</Text>
          <Text style={styles.sub}>No shiny pop-ups. Just a small record of who you've become.</Text>
        </View>

        {/* Achievement grid — 2 columns */}
        <View style={styles.grid}>
          {ACHIEVEMENTS.map(a => (
            <View key={a.id} style={styles.gridCell}>
              <AchievementBadge item={a} />
            </View>
          ))}
        </View>

        {/* Next milestone card */}
        {nextUp && (
          <View style={styles.nextCard}>
            <View style={styles.nextInfo}>
              <Text style={[styles.eyebrow, { color: Colors.ink4 }]}>Next milestone</Text>
              <Text style={styles.nextTitle}>
                <Text style={[styles.nextTitleAccent]}>{nextUp.name}</Text> — {daysAway} days away.
              </Text>
              <Text style={styles.nextSub}>Keep your "Read 30 minutes" streak going.</Text>
            </View>
            <ProgressRing
              value={Math.round(((100 - daysAway) / 100) * 100)}
              size={100}
              stroke={9}
              color={Colors.accent}
              track="rgba(255,255,255,0.15)"
              label={`47/100`}
              sub="DAYS"
            />
          </View>
        )}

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

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[3], marginBottom: Space[4] },
  gridCell: { width: '47%' },

  badge: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.line,
    ...Shadows.sm,
  },
  badgeLocked: { opacity: 0.5 },
  badgeCircle: {
    width: 60,
    height: 60,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Space[3],
  },
  badgeGlyph: { fontSize: 26, fontWeight: '700' },
  badgeName: { fontSize: 13, fontWeight: '700', color: Colors.ink, textAlign: 'center', marginBottom: 4 },
  badgeNameLocked: { color: Colors.ink3 },
  badgeDesc: { fontSize: 11, color: Colors.ink3, textAlign: 'center', lineHeight: 15 },
  badgeLockTag: { ...Typography.eyebrow, color: Colors.ink4, marginTop: Space[2] },

  nextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[4],
    backgroundColor: '#1a1a1a',
    borderRadius: Radius.md,
    padding: Space[5],
    ...Shadows.md,
  },
  nextInfo: { flex: 1, gap: 6 },
  nextTitle: { fontFamily: 'Georgia', fontSize: 18, fontWeight: '400', color: Colors.paper, lineHeight: 24 },
  nextTitleAccent: { fontStyle: 'italic', color: Colors.accent },
  nextSub: { fontSize: 13, color: Colors.ink4, lineHeight: 18 },
});
