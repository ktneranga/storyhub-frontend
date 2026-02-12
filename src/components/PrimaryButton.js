import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows, spacing } from '../theme';

const PrimaryButton = ({
  title,
  onPress,
  variant = 'filled',
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  disabled = false,
  fullWidth = false,
  size = 'large',
  color,
}) => {
  const bgColor = color || colors.primary;
  const isOutline = variant === 'outline';
  const paddingVertical = size === 'large' ? spacing.lg : spacing.sm;
  const fontSize = size === 'large' ? 18 : 14;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { paddingVertical },
        isOutline
          ? { backgroundColor: 'transparent', borderWidth: 1, borderColor: bgColor }
          : { backgroundColor: bgColor, ...shadows.light },
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {icon && iconPosition === 'left' && (
        <Ionicons
          name={icon}
          size={size === 'large' ? 20 : 16}
          color={isOutline ? bgColor : colors.white}
          style={styles.iconLeft}
        />
      )}
      <Text
        style={[
          styles.text,
          { fontSize },
          { color: isOutline ? bgColor : colors.white },
          textStyle,
        ]}
      >
        {title}
      </Text>
      {icon && iconPosition === 'right' && (
        <Ionicons
          name={icon}
          size={size === 'large' ? 20 : 16}
          color={isOutline ? bgColor : colors.white}
          style={styles.iconRight}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.button,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    fontWeight: 'bold',
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default PrimaryButton;
