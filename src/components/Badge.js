import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing } from '../theme';

const VARIANTS = {
  primary: colors.primary,
  success: colors.success,
  warning: colors.warning,
  error: colors.error,
};

const Badge = ({ label, variant = 'primary', color, style }) => {
  const backgroundColor = color || VARIANTS[variant] || colors.primary;

  return (
    <View style={[styles.badge, { backgroundColor }, style]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.tag,
    alignSelf: 'flex-start',
  },
  text: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
});

export default Badge;
