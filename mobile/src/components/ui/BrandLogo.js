import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../../utils/theme';

export function BrandMark({ size = 52 }) {
  return (
    <View style={[styles.markContainer, { width: size, height: size, borderRadius: size * 0.32 }]}>
      <LinearGradient
        colors={['#0EA5E9', '#0284C7', '#0F172A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradientBackdrop, { borderRadius: size * 0.32 }]}
      >
        <View style={styles.innerMark}>
          <Ionicons name="shield-checkmark" size={size * 0.52} color="#F8FAFC" />
          <View style={styles.orbitRing} />
        </View>
      </LinearGradient>
      {/* Precision Node Dot */}
      <View style={styles.nodeDot} />
    </View>
  );
}

export default function BrandLogo({ size = 'lg', showSubtitle = true, style }) {
  const isLarge = size === 'lg';
  const markSize = isLarge ? 56 : 42;

  return (
    <View style={[styles.container, style]}>
      <BrandMark size={markSize} />
      <View style={styles.textContainer}>
        <View style={styles.titleRow}>
          <Text style={[styles.brandTitle, isLarge && styles.brandTitleLg]}>Trade</Text>
          <Text style={[styles.brandTitleAccent, isLarge && styles.brandTitleLg]}>Grid</Text>
        </View>
        {showSubtitle && (
          <Text style={styles.brandSub}>FIELD OPERATIONS SUITE</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markContainer: {
    position: 'relative',
    borderWidth: 1.5,
    borderColor: 'rgba(14, 165, 233, 0.4)',
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientBackdrop: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerMark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitRing: {
    position: 'absolute',
    width: '110%',
    height: '110%',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderStyle: 'dashed',
  },
  nodeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#38BDF8',
    borderWidth: 1.5,
    borderColor: '#090D16',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  brandTitleAccent: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0EA5E9',
    letterSpacing: -0.5,
  },
  brandTitleLg: {
    fontSize: 28,
  },
  brandSub: {
    fontSize: 9,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 2,
    marginTop: 2,
  },
});
