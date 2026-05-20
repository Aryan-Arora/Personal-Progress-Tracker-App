import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, TextInput, Switch, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';

const ACCENTS = [
  { id: 'terracotta', color: '#d97757' },
  { id: 'indigo',     color: '#3b5bdb' },
  { id: 'moss',       color: '#1f8a5b' },
  { id: 'lavender',   color: '#b48be8' },
  { id: 'amber',      color: '#e8c547' },
  { id: 'coral',      color: '#e8556b' },
];

function SettingRow({ label, desc, children }) {
  return (
    <View style={styles.settingRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.settingLabel}>{label}</Text>
        {desc ? <Text style={styles.settingDesc}>{desc}</Text> : null}
      </View>
      {children}
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

export default function SettingsScreen({ onSignOut, userName: initialName = 'Aryan' }) {
  const [name, setName] = useState(initialName);
  const [reminderTime, setReminderTime] = useState('8:00 AM');
  const [weekStart, setWeekStart] = useState('Monday');
  const [sound, setSound] = useState(true);
  const [confetti, setConfetti] = useState(true);
  const [accent, setAccent] = useState('#d97757');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Preferences</Text>
          <Text style={styles.heading}><Text style={styles.headingItalic}>Settings</Text>.</Text>
          <Text style={styles.sub}>Make this place yours.</Text>
        </View>

        {/* Profile */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{name[0]?.toUpperCase() || 'A'}</Text>
            </View>
            <View>
              <Text style={styles.profileName}>{name}</Text>
              <Text style={styles.profileMeta}>Member since March '25</Text>
            </View>
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>NAME</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>EMAIL</Text>
            <TextInput
              style={styles.input}
              defaultValue="aryan@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Rhythm */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rhythm</Text>
          <SettingRow label="Daily reminder" desc="When to nudge you to check in">
            <TextInput style={[styles.input, styles.inputSmall]} value={reminderTime} onChangeText={setReminderTime} />
          </SettingRow>
          <Divider />
          <SettingRow label="Week starts on" desc="Affects calendar and stats">
            <Pressable
              style={styles.selector}
              onPress={() => setWeekStart(weekStart === 'Monday' ? 'Sunday' : 'Monday')}
            >
              <Text style={styles.selectorText}>{weekStart}</Text>
            </Pressable>
          </SettingRow>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <Text style={[styles.fieldLabel, { marginBottom: Space[3] }]}>ACCENT COLOR</Text>
          <View style={styles.accents}>
            {ACCENTS.map(a => (
              <Pressable
                key={a.id}
                style={[styles.accentDot, { backgroundColor: a.color }, accent === a.color && styles.accentDotActive]}
                onPress={() => setAccent(a.color)}
              />
            ))}
          </View>
        </View>

        {/* Feel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Feel</Text>
          <SettingRow label="Sound on check-off" desc="A soft chime when you log a habit">
            <Switch value={sound} onValueChange={setSound} trackColor={{ true: Colors.ink }} thumbColor={Colors.paper} />
          </SettingRow>
          <Divider />
          <SettingRow label="Confetti rewards" desc="Confetti when you finish all habits">
            <Switch value={confetti} onValueChange={setConfetti} trackColor={{ true: Colors.ink }} thumbColor={Colors.paper} />
          </SettingRow>
        </View>

        {/* Data */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <View style={styles.dataRow}>
            <Pressable style={styles.ghostBtn} onPress={() => Alert.alert('Export', 'CSV export coming soon.')}>
              <Text style={styles.ghostBtnText}>Export as CSV</Text>
            </Pressable>
            <Pressable style={styles.ghostBtn} onPress={() => Alert.alert('Reset', 'Are you sure?')}>
              <Text style={styles.ghostBtnText}>Reset progress</Text>
            </Pressable>
            <Pressable onPress={onSignOut} style={{ marginLeft: 'auto' }}>
              <Text style={styles.signOut}>Sign out</Text>
            </Pressable>
          </View>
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

  section: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    padding: Space[4],
    borderWidth: 1,
    borderColor: Colors.line,
    marginBottom: Space[3],
    ...Shadows.sm,
  },
  sectionTitle: { ...Typography.headingSm, color: Colors.ink, marginBottom: Space[4] },

  profileRow: { flexDirection: 'row', alignItems: 'center', gap: Space[3], marginBottom: Space[4] },
  avatar: {
    width: 50, height: 50, borderRadius: Radius.full,
    backgroundColor: Colors.ink,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: Colors.paper, fontSize: 20, fontWeight: '700' },
  profileName: { fontSize: 16, fontWeight: '600', color: Colors.ink },
  profileMeta: { fontSize: 12, color: Colors.ink3, marginTop: 2 },

  field: { marginBottom: Space[3] },
  fieldLabel: { ...Typography.eyebrow, color: Colors.ink3, marginBottom: 6 },
  input: {
    backgroundColor: Colors.bg,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: Space[3],
    paddingVertical: Space[2],
    fontSize: 14,
    color: Colors.ink,
  },
  inputSmall: { width: 120, textAlign: 'center' },

  settingRow: { flexDirection: 'row', alignItems: 'center', gap: Space[4], paddingVertical: 4 },
  settingLabel: { fontSize: 14, fontWeight: '500', color: Colors.ink },
  settingDesc: { fontSize: 12, color: Colors.ink3, marginTop: 2 },
  divider: { height: 1, backgroundColor: Colors.line, marginVertical: Space[3] },

  selector: {
    backgroundColor: Colors.bg,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  selectorText: { fontSize: 13, fontWeight: '500', color: Colors.ink },

  accents: { flexDirection: 'row', gap: Space[3], flexWrap: 'wrap' },
  accentDot: { width: 34, height: 34, borderRadius: Radius.full },
  accentDotActive: {
    borderWidth: 2.5,
    borderColor: Colors.ink,
    shadowColor: Colors.ink,
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 0 },
  },

  dataRow: { flexDirection: 'row', alignItems: 'center', gap: Space[3], flexWrap: 'wrap' },
  ghostBtn: {
    paddingHorizontal: Space[3],
    paddingVertical: Space[2],
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  ghostBtnText: { fontSize: 13, color: Colors.ink2 },
  signOut: { fontSize: 13, fontWeight: '600', color: Colors.accent2 },
});
