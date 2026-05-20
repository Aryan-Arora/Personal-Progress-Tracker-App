import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors, Space, Radius, Shadows } from '../tokens';
import { getCategory } from '../data/mockData';

export default function HabitRow({ habit, onToggle, onOpen }) {
  const cat = getCategory(habit.category);
  const isHot = habit.streak >= 7;

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }, habit.completedToday && styles.rowDone]}
      onPress={() => onOpen?.(habit)}
    >
      {/* Glyph */}
      <View style={[styles.glyph, { backgroundColor: cat.tint }]}>
        <Text style={[styles.glyphText, { color: cat.color }]}>{habit.glyph}</Text>
      </View>

      {/* Title + meta */}
      <View style={styles.info}>
        <Text style={[styles.title, habit.completedToday && styles.titleDone]}>
          {habit.name}
        </Text>
        <Text style={styles.meta}>
          <Text style={{ color: cat.color, fontWeight: '600' }}>{cat.name}</Text>
          {'  ·  '}{habit.frequency}
        </Text>
      </View>

      {/* Streak */}
      <View style={[styles.streak, isHot && styles.streakHot]}>
        <Text style={[styles.streakIcon, isHot && styles.streakIconHot]}>🔥</Text>
        <Text style={[styles.streakNum, isHot && styles.streakNumHot]}>{habit.streak}</Text>
      </View>

      {/* Check button */}
      <Pressable
        style={[styles.check, habit.completedToday && styles.checkDone]}
        onPress={() => onToggle?.(habit)}
        hitSlop={8}
      >
        {habit.completedToday && (
          <Text style={styles.checkTick}>✓</Text>
        )}
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[3],
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    marginBottom: Space[2],
    borderWidth: 1,
    borderColor: Colors.line,
    ...Shadows.sm,
  },
  rowDone: {
    opacity: 0.65,
  },
  glyph: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphText: {
    fontSize: 22,
    lineHeight: 26,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.ink,
    lineHeight: 20,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: Colors.ink3,
  },
  meta: {
    fontSize: 12,
    color: Colors.ink3,
    lineHeight: 16,
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: Space[2],
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.bg,
  },
  streakHot: {
    backgroundColor: '#fff0ed',
  },
  streakIcon: {
    fontSize: 11,
  },
  streakIconHot: {},
  streakNum: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.ink3,
  },
  streakNumHot: {
    color: Colors.body,
  },
  check: {
    width: 32,
    height: 32,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bg,
  },
  checkDone: {
    backgroundColor: Colors.ink,
    borderColor: Colors.ink,
  },
  checkTick: {
    color: Colors.paper,
    fontSize: 14,
    fontWeight: '700',
  },
});
