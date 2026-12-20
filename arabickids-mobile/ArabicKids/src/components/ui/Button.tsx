/**
 * Composant Button réutilisable basé sur le design system identifié
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, typography, layout } from '../../constants';
import { ButtonProps } from '../../types';

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: layout.borderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      opacity: disabled ? 0.6 : 1,
    };

    // Styles de taille
    const sizeStyles: Record<string, ViewStyle> = {
      sm: {
        paddingHorizontal: layout.spacing.md,
        paddingVertical: layout.spacing.sm,
        minHeight: 36,
      },
      md: {
        paddingHorizontal: layout.spacing.lg,
        paddingVertical: layout.spacing.md,
        minHeight: 44,
      },
      lg: {
        paddingHorizontal: layout.spacing.xl,
        paddingVertical: layout.spacing.lg,
        minHeight: 52,
      },
    };

    // Styles de variant
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: colors.primary[500],
        ...layout.shadows.sm,
      },
      secondary: {
        backgroundColor: colors.secondary.blue,
        ...layout.shadows.sm,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.primary[500],
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontFamily: typography.fontFamily.primary,
      fontWeight: typography.fontWeight.semibold,
    };

    const sizeStyles: Record<string, TextStyle> = {
      sm: {
        fontSize: typography.fontSize.sm,
      },
      md: {
        fontSize: typography.fontSize.base,
      },
      lg: {
        fontSize: typography.fontSize.lg,
      },
    };

    const variantStyles: Record<string, TextStyle> = {
      primary: {
        color: '#ffffff',
      },
      secondary: {
        color: '#ffffff',
      },
      outline: {
        color: colors.primary[500],
      },
      ghost: {
        color: colors.primary[500],
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'secondary' ? '#ffffff' : colors.primary[500]}
        />
      ) : (
        <>
          {icon && (
            <Text style={[getTextStyle(), { marginRight: layout.spacing.sm }]}>
              {icon}
            </Text>
          )}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
