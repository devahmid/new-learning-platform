/**
 * Écran de landing temporaire
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, layout } from '../../constants';

const LandingScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>ArabicKids</Text>
        <Text style={styles.subtitle}>Plateforme d'apprentissage en ligne</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: layout.spacing.lg,
  },
  title: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.primary[500],
    marginBottom: layout.spacing.md,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.neutral[600],
    textAlign: 'center',
  },
});

export default LandingScreen;

