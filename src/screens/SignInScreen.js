import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Colors, Space, Radius, Shadows, Typography } from '../tokens';

function FlowbitMark({ size = 28 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path
        d="M4.5 16 C 8.5 8, 13 8, 16 16 S 23.5 24, 27.5 16"
        stroke="#1a1a1a"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M16 13.4 A2.6 2.6 0 1 1 16 18.6 A2.6 2.6 0 1 1 16 13.4" fill={Colors.accent} />
    </Svg>
  );
}

export default function SignInScreen({ onSignIn }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('aryan@example.com');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  const isSignup = mode === 'signup';

  function submit() {
    if (!email || !password) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      onSignIn?.({ name: name || 'Aryan', email });
    }, 650);
  }

  function sendMagic() {
    setMagicSent(true);
    setTimeout(() => setMagicSent(false), 3000);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

          {/* Logo badge */}
          <View style={styles.logoWrap}>
            <View style={styles.logoBadge}>
              <FlowbitMark size={36} />
            </View>
            <Text style={styles.wordmark}>flowbit</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>
            {isSignup ? <>Make <Text style={styles.titleItalic}>space</Text>.</> : <>Welcome <Text style={styles.titleItalic}>back</Text>.</>}
          </Text>
          <Text style={styles.subtitle}>
            {isSignup ? 'Begin a quieter kind of progress.' : 'Sign in to keep your streak going.'}
          </Text>

          {/* Form */}
          <View style={styles.form}>
            {isSignup && (
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>NAME</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor={Colors.ink4}
                  autoCapitalize="words"
                />
              </View>
            )}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>EMAIL</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={Colors.ink4}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>PASSWORD</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPwd}
                  placeholder="••••••••"
                  placeholderTextColor={Colors.ink4}
                  autoCapitalize="none"
                />
                <Pressable style={styles.showBtn} onPress={() => setShowPwd(s => !s)}>
                  <Text style={styles.showBtnText}>{showPwd ? 'hide' : 'show'}</Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              style={[styles.submitBtn, busy && { opacity: 0.7 }]}
              onPress={submit}
              disabled={busy}
            >
              <Text style={styles.submitBtnText}>
                {busy ? 'Just a moment…' : isSignup ? 'Get started →' : 'Continue →'}
              </Text>
            </Pressable>
          </View>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Magic link */}
          <Pressable style={styles.magicBtn} onPress={sendMagic}>
            <Text style={styles.magicBtnText}>✉ Email me a sign-in link</Text>
          </Pressable>
          {magicSent && (
            <View style={styles.magicConfirm}>
              <Text style={styles.magicConfirmText}>Check your inbox · we sent a link to {email}</Text>
            </View>
          )}

          {/* Mode toggle */}
          <View style={styles.modeRow}>
            <Text style={styles.modePre}>{isSignup ? 'Already have an account? ' : 'New to Flowbit? '}</Text>
            <Pressable onPress={() => setMode(isSignup ? 'signin' : 'signup')}>
              <Text style={styles.modeLink}>{isSignup ? 'Sign in' : 'Create an account'}</Text>
            </Pressable>
          </View>

          {/* Terms */}
          <Text style={styles.terms}>
            By continuing, you agree to our Terms and Privacy.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  content: {
    padding: Space[6],
    paddingTop: Space[10],
    flexGrow: 1,
  },

  logoWrap: { alignItems: 'center', marginBottom: Space[8] },
  logoBadge: {
    width: 68, height: 68,
    borderRadius: 20,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Space[3],
    ...Shadows.md,
  },
  wordmark: { fontSize: 18, fontWeight: '700', letterSpacing: -0.5, color: Colors.ink2 },

  title: { fontFamily: 'Georgia', fontSize: 40, fontWeight: '400', color: Colors.ink, textAlign: 'center', lineHeight: 46, letterSpacing: -1, marginBottom: Space[2] },
  titleItalic: { fontStyle: 'italic', color: Colors.accent2 },
  subtitle: { fontSize: 14, color: Colors.ink3, textAlign: 'center', marginBottom: Space[8] },

  form: { gap: Space[4], marginBottom: Space[5] },
  field: { gap: 6 },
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
  passwordWrap: { position: 'relative' },
  passwordInput: { paddingRight: 70 },
  showBtn: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -14 }],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.bg,
  },
  showBtnText: { fontSize: 11, fontWeight: '700', color: Colors.ink3, letterSpacing: 0.4, textTransform: 'uppercase' },

  submitBtn: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.sm,
    paddingVertical: Space[4],
    alignItems: 'center',
    marginTop: Space[2],
    ...Shadows.sm,
  },
  submitBtnText: { fontSize: 15, fontWeight: '700', color: Colors.paper },

  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: Space[3], marginBottom: Space[4] },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.line },
  dividerText: { fontSize: 11, fontWeight: '700', letterSpacing: 1.5, color: Colors.ink4, textTransform: 'uppercase' },

  magicBtn: {
    backgroundColor: Colors.paper,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingVertical: Space[3],
    alignItems: 'center',
    marginBottom: Space[3],
  },
  magicBtnText: { fontSize: 14, color: Colors.ink2 },

  magicConfirm: {
    backgroundColor: Colors.accentTint,
    borderRadius: Radius.sm,
    padding: Space[3],
    marginBottom: Space[3],
  },
  magicConfirmText: { fontSize: 13, color: Colors.accent2, textAlign: 'center' },

  modeRow: { flexDirection: 'row', justifyContent: 'center', marginTop: Space[6], marginBottom: Space[3] },
  modePre: { fontSize: 13, color: Colors.ink3 },
  modeLink: { fontSize: 13, fontWeight: '700', color: Colors.accent2 },

  terms: { fontSize: 11, color: Colors.ink4, textAlign: 'center', lineHeight: 16 },
});
