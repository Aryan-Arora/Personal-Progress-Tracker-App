import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';
import { CATEGORIES } from '../data/mockData';

const GLYPHS = ['↗', '✸', '♪', '◐', '▲', '¿', '◉', '❦', '✦', '◇', '☀', '✿'];
const FREQS = ['Daily', '5x / week', '3x / week', 'Weekly'];

export default function AddHabitModal({ visible, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [cat, setCat] = useState('body');
  const [glyph, setGlyph] = useState('↗');
  const [freq, setFreq] = useState('Daily');
  const [note, setNote] = useState('');

  function reset() {
    setName(''); setCat('body'); setGlyph('↗'); setFreq('Daily'); setNote('');
  }

  function submit() {
    if (!name.trim()) return;
    onCreate?.({
      id: 'h' + Date.now(),
      name: name.trim(),
      glyph,
      category: cat,
      frequency: freq,
      streak: 0,
      target: freq === 'Daily' ? 30 : 12,
      completedToday: false,
      history: [],
    });
    reset();
    onClose();
  }

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={handleClose}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>New habit</Text>
              <Text style={styles.title}>Plant something <Text style={styles.titleItalic}>small</Text>.</Text>
            </View>
            <Pressable style={styles.closeBtn} onPress={handleClose}>
              <Text style={styles.closeBtnText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

            {/* Name */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>WHAT WILL YOU DO?</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Stretch for 5 minutes"
                placeholderTextColor={Colors.ink4}
                autoFocus
              />
            </View>

            {/* Category */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>WHICH WORLD?</Text>
              <View style={styles.catGrid}>
                {CATEGORIES.map(c => (
                  <Pressable
                    key={c.id}
                    style={[styles.catCard, cat === c.id && styles.catCardOn]}
                    onPress={() => setCat(c.id)}
                  >
                    <View style={[styles.catSwatch, { backgroundColor: c.color }]} />
                    <Text style={styles.catName}>{c.name}</Text>
                    <Text style={styles.catSub}>{c.sub}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Glyph picker */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>PICK A GLYPH</Text>
              <View style={styles.glyphs}>
                {GLYPHS.map(g => (
                  <Pressable
                    key={g}
                    style={[styles.glyphBtn, glyph === g && styles.glyphBtnOn]}
                    onPress={() => setGlyph(g)}
                  >
                    <Text style={styles.glyphText}>{g}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Frequency */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>HOW OFTEN?</Text>
              <View style={styles.freqRow}>
                {FREQS.map(f => (
                  <Pressable
                    key={f}
                    style={[styles.freqPill, freq === f && styles.freqPillOn]}
                    onPress={() => setFreq(f)}
                  >
                    <Text style={[styles.freqText, freq === f && styles.freqTextOn]}>{f}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Why note */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>WHY DOES THIS MATTER TO YOU?</Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                value={note}
                onChangeText={setNote}
                placeholder="A sentence you'll read on hard days..."
                placeholderTextColor={Colors.ink4}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <Pressable style={styles.cancelBtn} onPress={handleClose}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.submitBtn, !name.trim() && { opacity: 0.4 }]}
                onPress={submit}
                disabled={!name.trim()}
              >
                <Text style={styles.submitBtnText}>+ Plant habit</Text>
              </Pressable>
            </View>

            <View style={{ height: Space[8] }} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: Space[5],
    paddingTop: Space[6],
    backgroundColor: Colors.paper,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  eyebrow: { ...Typography.eyebrow, color: Colors.ink3, marginBottom: 4 },
  title: { fontFamily: 'Georgia', fontSize: 22, fontWeight: '400', color: Colors.ink, lineHeight: 28 },
  titleItalic: { fontStyle: 'italic', color: Colors.accent2 },
  closeBtn: {
    width: 32, height: 32, borderRadius: Radius.full,
    backgroundColor: Colors.bg, borderWidth: 1, borderColor: Colors.line,
    alignItems: 'center', justifyContent: 'center',
  },
  closeBtnText: { fontSize: 14, color: Colors.ink3 },

  scroll: { flex: 1 },
  form: { padding: Space[5], gap: Space[5] },

  field: { gap: 8 },
  fieldLabel: { ...Typography.eyebrow, color: Colors.ink3 },
  input: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: Space[4],
    paddingVertical: Space[3],
    fontSize: 15,
    color: Colors.ink,
  },
  textarea: { minHeight: 80, paddingTop: Space[3] },

  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[2] },
  catCard: {
    width: '47%',
    backgroundColor: Colors.paper,
    borderRadius: Radius.sm,
    padding: Space[3],
    borderWidth: 1.5,
    borderColor: Colors.line,
    gap: 4,
  },
  catCardOn: { borderColor: Colors.ink },
  catSwatch: { width: 22, height: 22, borderRadius: Radius.xs, marginBottom: 2 },
  catName: { fontSize: 13, fontWeight: '700', color: Colors.ink },
  catSub: { fontSize: 11, color: Colors.ink3 },

  glyphs: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[2] },
  glyphBtn: {
    width: 44, height: 44, borderRadius: Radius.sm,
    borderWidth: 1, borderColor: Colors.line,
    backgroundColor: Colors.bg,
    alignItems: 'center', justifyContent: 'center',
  },
  glyphBtnOn: { borderWidth: 2, borderColor: Colors.ink, backgroundColor: Colors.paper },
  glyphText: { fontFamily: 'Georgia', fontSize: 22, color: Colors.ink },

  freqRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[2] },
  freqPill: {
    paddingHorizontal: Space[3],
    paddingVertical: Space[2],
    borderRadius: Radius.full,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  freqPillOn: { backgroundColor: Colors.ink, borderColor: Colors.ink },
  freqText: { fontSize: 13, fontWeight: '500', color: Colors.ink2 },
  freqTextOn: { color: Colors.paper },

  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: Space[3] },
  cancelBtn: {
    paddingHorizontal: Space[4],
    paddingVertical: Space[3],
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  cancelBtnText: { fontSize: 14, color: Colors.ink2 },
  submitBtn: {
    paddingHorizontal: Space[5],
    paddingVertical: Space[3],
    borderRadius: Radius.sm,
    backgroundColor: Colors.accent,
    ...Shadows.sm,
  },
  submitBtnText: { fontSize: 14, fontWeight: '700', color: Colors.paper },
});
