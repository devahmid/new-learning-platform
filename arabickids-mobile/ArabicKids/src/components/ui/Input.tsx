/**
 * Composant Input réutilisable basé sur le design system identifié
 */

import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, typography, layout } from '../../constants';
import { InputProps } from '../../types';

const Input: React.FC<InputProps & { onBlur?: () => void; autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' }> = ({
  label,
  placeholder,
  value,
  onChangeText,
  onBlur,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  autoCapitalize = 'none',
}) => {
  const getContainerStyle = (): ViewStyle => ({
    marginBottom: layout.spacing.md,
  });

  const getLabelStyle = (): TextStyle => ({
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.neutral[700],
    marginBottom: layout.spacing.sm,
  });

  const getInputStyle = (): ViewStyle & TextStyle => ({
    borderWidth: 1,
    borderColor: error ? colors.status.error : colors.neutral[300],
    borderRadius: layout.borderRadius.md,
    paddingHorizontal: layout.spacing.md,
    paddingVertical: layout.spacing.md,
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.primary,
    color: colors.neutral[900],
    backgroundColor: '#ffffff',
    minHeight: multiline ? 80 : 44,
  });

  const getErrorStyle = (): TextStyle => ({
    fontSize: typography.fontSize.sm,
    color: colors.status.error,
    marginTop: layout.spacing.sm,
  });

  return (
    <View style={getContainerStyle()}>
      {label && <Text style={getLabelStyle()}>{label}</Text>}
      <TextInput
        style={getInputStyle()}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[400]}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        autoCapitalize={autoCapitalize}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
      {error && <Text style={getErrorStyle()}>{error}</Text>}
    </View>
  );
};

export default Input;
