import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../../utils/theme';

export default function Avatar({ name = 'Technician', size = 40, style }) {
  const seed = encodeURIComponent(name);
  const avatarUrl = `https://api.dicebear.com/7.x/bottts-neutral/png?seed=${seed}&size=${size * 2}&backgroundColor=0d1322`;

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
    >
      <Image
        source={{ uri: avatarUrl }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardElevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderCyan,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
