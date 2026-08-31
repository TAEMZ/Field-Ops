import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../utils/theme';

export function TradeGridMark({ size = 48, style }) {
  return (
    <Image
      source={require('../../../assets/logo.png')}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
    />
  );
}

export default function TradeGridLogo({ size = 'md', showTagline = true, vertical = false, style }) {
  const isLg = size === 'lg';
  const isSm = size === 'sm';
  const markSize = isLg ? 68 : isSm ? 32 : 44;
  const titleSize = isLg ? 30 : isSm ? 18 : 22;

  return (
    <View style={[styles.container, vertical && styles.verticalContainer, style]}>
      <TradeGridMark size={markSize} />
      <View style={[styles.textWrap, vertical && styles.verticalTextWrap]}>
        <View style={styles.titleRow}>
          <Text style={[styles.brandText, { fontSize: titleSize }]}>Trade</Text>
          <Text style={[styles.brandAccent, { fontSize: titleSize }]}>Grid</Text>
        </View>
        {showTagline && (
          <Text style={styles.tagline}>
            OPERATIONS CONTROL SYSTEM
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  verticalContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 8,
  },
  textWrap: {
    justifyContent: 'center',
  },
  verticalTextWrap: {
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandText: {
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  brandAccent: {
    fontWeight: '900',
    color: '#06B6D4',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 8,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginTop: 2,
  },
});
