import React, { useEffect, useRef } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '../tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function ProgressRing({
  value = 0,
  size = 130,
  stroke = 10,
  color = Colors.accent,
  track = Colors.line,
  label,
  sub,
  style,
}) {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: value,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const strokeDashoffset = animValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const displayLabel = label ?? `${Math.round(value)}%`;

  return (
    <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={track} strokeWidth={stroke}
        />
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontFamily: 'Georgia', fontSize: size * 0.22, fontWeight: '400', color: Colors.ink, lineHeight: size * 0.26 }}>
          {displayLabel}
        </Text>
        {sub ? (
          <Text style={{ fontSize: 9, fontWeight: '700', letterSpacing: 1, color: Colors.ink4, marginTop: 1 }}>
            {sub}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
