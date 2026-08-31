import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  iconName = null,
  style,
  textStyle,
}) {
  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[styles.wrapper, style, isDisabled && styles.disabled]}
      >
        <View style={styles.primaryInner}>
          {loading ? (
            <ActivityIndicator color="#000000" size="small" />
          ) : (
            <View style={styles.content}>
              {iconName && <Ionicons name={iconName} size={18} color="#000000" style={styles.icon} />}
              <Text style={[styles.primaryText, textStyle]}>{title}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  const variantStyles = {
    secondary: styles.secondary,
    outline: styles.outline,
    danger: styles.danger,
  }[variant] || styles.secondary;

  const variantTextStyles = {
    secondary: styles.secondaryText,
    outline: styles.outlineText,
    danger: styles.dangerText,
  }[variant] || styles.secondaryText;

  const iconColor =
    variant === 'outline' ? COLORS.cyan
    : variant === 'danger' ? COLORS.danger
    : COLORS.textPrimary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[styles.button, variantStyles, style, isDisabled && styles.disabled]}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.textPrimary} size="small" />
      ) : (
        <View style={styles.content}>
          {iconName && <Ionicons name={iconName} size={18} color={iconColor} style={styles.icon} />}
          <Text style={[variantTextStyles, textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  primaryInner: {
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cyan,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 6,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 0.2,
  },
  secondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryText: {
    color: COLORS.textPrimary,
    fontWeight: '700',
    fontSize: 14,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.cyan,
  },
  outlineText: {
    color: COLORS.cyan,
    fontWeight: '700',
    fontSize: 14,
  },
  danger: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  dangerText: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: 14,
  },
  disabled: {
    opacity: 0.5,
  },
});
