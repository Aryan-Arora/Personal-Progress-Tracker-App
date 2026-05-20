import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { CATEGORIES } from '../data/mockData';

const TIMES = ['Morning', 'Midday', 'Evening', 'Night owl'];

const STEP_ART = {
  garden: '🌱',
  hello:  '👋',
  pick:   '🌍',
  clock:  '⏰',
};

const STEPS = [
  {
    art: 'garden',
    eyebrow: 'Welcome',
    title: ['A quiet place to ', 'grow', ' the parts of life you care about.'],
    body: 'No leaderboards. No streak shaming. Just a tracker that respects your attention and rewards consistency.',
  },
  {
    art: 'hello',
    eyebrow: 'Introduce yourself',
    title: ['What should we ', 'call you', '?'],
    body: "We'll greet you here. Change it any time in Settings.",
  },
  {
    art: 'pick',
    eyebrow: 'Pick your worlds',
    title: ['What feels worth ', 'tending', ' right now?'],
    body: 'Pick a couple. You can add or retire categories whenever.',
  },
  {
    art: 'clock',
    eyebrow: 'Your rhythm',
    title: ['When do you ', 'log in', ' best?'],
    body: "We'll send a gentle nudge if you haven't checked in by then.",
  },
];

export default function OnboardingScreen({ onFinish }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Aryan');
  const [picks, setPicks] = useState(['body', 'mind']);
  const [time, setTime] = useState('Morning');

  const s = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function next() {
    if (isLast) onFinish?.({ name, picks, time });
    else setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }
  function togglePick(id) {
    setPicks(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Top row: progress dots + skip */}
        <View style={styles.topBar}>
          <View style={styles.dots}>
            {STEPS.map((_, i) => (
              <View key={i} style={[styles.dot, i === step && styles.dotActive, i < step && styles.dotDone]} />
            ))}
          </View>
          <Pressable onPress={() => onFinish?.({ name, picks, time })}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>

        {/* Art */}
        <LinearGradient colors={['#2d2a24', '#1a1a1a']} style={styles.artBox}>
          <Text style={styles.artEmoji}>{STEP_ART[s.art]}</Text>
          <Text style={styles.artStepLabel}>{s.eyebrow} · {step + 1} / {STEPS.length}</Text>
        </LinearGradient>

        {/* Text */}
        <View style={styles.textBox}>
          <Text style={styles.stepTitle}>
            {s.title[0]}<Text style={styles.stepTitleItalic}>{s.title[1]}</Text>{s.title[2]}
          </Text>
          <Text style={styles.stepBody}>{s.body}</Text>
        </View>

        {/* Step-specific input */}
        {step === 1 && (
          <View style={styles.inputWrap}>
            <Text style={styles.fieldLabel}>YOUR NAME</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="What should we call you?"
              placeholderTextColor={Colors.ink4}
              autoCapitalize="words"
              autoFocus
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.catGrid}>
            {CATEGORIES.map(c => {
              const on = picks.includes(c.id);
              return (
                <Pressable
                  key={c.id}
                  style={[styles.catCard, on && styles.catCardOn]}
                  onPress={() => togglePick(c.id)}
                >
                  <View style={[styles.catSwatch, { backgroundColor: c.color }]} />
                  <Text style={styles.catName}>{c.name}</Text>
                  <Text style={styles.catSub}>{c.sub}</Text>
                  {on && <View style={styles.catCheck}><Text style={styles.catCheckText}>✓</Text></View>}
                </Pressable>
              );
            })}
          </View>
        )}

        {step === 3 && (
          <View style={styles.timeGrid}>
            {TIMES.map(t => (
              <Pressable
                key={t}
                style={[styles.timePill, time === t && styles.timePillOn]}
                onPress={() => setTime(t)}
              >
                <Text style={[styles.timePillText, time === t && styles.timePillTextOn]}>{t}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Navigation */}
        <View style={styles.navRow}>
          {step > 0 ? (
            <Pressable style={styles.backBtn} onPress={back}>
              <Text style={styles.backBtnText}>← Back</Text>
            </Pressable>
          ) : <View />}
          <Pressable style={styles.nextBtn} onPress={next}>
            <Text style={styles.nextBtnText}>{isLast ? 'Get started →' : 'Next →'}</Text>
          </Pressable>
        </View>

        <View style={{ height: Space[10] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Space[5], flexGrow: 1 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Space[6] },
  dots: { flexDirection: 'row', gap: Space[2] },
  dot: { width: 8, height: 8, borderRadius: Radius.full, backgroundColor: Colors.line },
  dotActive: { backgroundColor: Colors.ink, width: 20 },
  dotDone: { backgroundColor: Colors.ink3 },
  skipText: { fontSize: 14, color: Colors.ink3, fontWeight: '500' },

  artBox: {
    borderRadius: Radius.lg,
    padding: Space[8],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Space[6],
    gap: Space[3],
    minHeight: 160,
  },
  artEmoji: { fontSize: 64 },
  artStepLabel: { ...Typography.eyebrow, color: Colors.ink4 },

  textBox: { marginBottom: Space[6] },
  stepTitle: { fontFamily: 'Georgia', fontSize: 28, fontWeight: '400', color: Colors.ink, lineHeight: 36, letterSpacing: -0.5, marginBottom: Space[3] },
  stepTitleItalic: { fontStyle: 'italic', color: Colors.accent2 },
  stepBody: { fontSize: 15, color: Colors.ink3, lineHeight: 23 },

  inputWrap: { marginBottom: Space[6] },
  fieldLabel: { ...Typography.eyebrow, color: Colors.ink3, marginBottom: 8 },
  input: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: Space[4],
    paddingVertical: Space[3],
    fontSize: 16,
    color: Colors.ink,
  },

  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[3], marginBottom: Space[6] },
  catCard: {
    width: '47%',
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1.5,
    borderColor: Colors.line,
    gap: 5,
    position: 'relative',
  },
  catCardOn: { borderColor: Colors.ink },
  catSwatch: { width: 28, height: 28, borderRadius: Radius.sm, marginBottom: 4 },
  catName: { fontSize: 15, fontWeight: '700', color: Colors.ink },
  catSub: { fontSize: 12, color: Colors.ink3 },
  catCheck: {
    position: 'absolute', top: Space[2], right: Space[2],
    width: 20, height: 20, borderRadius: Radius.full,
    backgroundColor: Colors.ink,
    alignItems: 'center', justifyContent: 'center',
  },
  catCheckText: { color: Colors.paper, fontSize: 11, fontWeight: '700' },

  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[2], marginBottom: Space[6] },
  timePill: {
    paddingHorizontal: Space[4],
    paddingVertical: Space[2],
    borderRadius: Radius.full,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  timePillOn: { backgroundColor: Colors.ink, borderColor: Colors.ink },
  timePillText: { fontSize: 14, fontWeight: '500', color: Colors.ink2 },
  timePillTextOn: { color: Colors.paper },

  navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Space[4] },
  backBtn: { paddingVertical: Space[3], paddingHorizontal: Space[4], borderRadius: Radius.sm, backgroundColor: Colors.paper, borderWidth: 1, borderColor: Colors.line },
  backBtnText: { fontSize: 14, fontWeight: '500', color: Colors.ink2 },
  nextBtn: { paddingVertical: Space[3], paddingHorizontal: Space[6], borderRadius: Radius.sm, backgroundColor: Colors.ink, ...Shadows.sm },
  nextBtnText: { fontSize: 15, fontWeight: '700', color: Colors.paper },
});
