import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { spacing } from '../theme/spacing';

export default function Layout({ title, children }: { title?: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  const isWeb = Platform.OS === 'web';

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: isWeb ? spacing.lg : spacing.md }]}>
      {title && <Text style={[styles.header, { color: colors.text }]}>{title}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: spacing.md },
});