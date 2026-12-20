/**
 * Palette de couleurs basée sur l'analyse du frontend Angular
 * Utilise la couleur principale Emerald et les couleurs identifiées
 */

export const colors = {
  // Couleurs principales (Emerald - couleur principale identifiée)
  primary: {
    50: '#f0fdf4',   // emerald-50
    100: '#dcfce7',  // emerald-100
    200: '#bbf7d0',  // emerald-200
    300: '#86efac',  // emerald-300
    400: '#4ade80',  // emerald-400
    500: '#10b981',  // emerald-500 (couleur principale)
    600: '#059669',  // emerald-600
    700: '#047857',  // emerald-700
    800: '#065f46',  // emerald-800
    900: '#064e3b',  // emerald-900
  },
  
  // Couleurs secondaires identifiées dans le CSS
  secondary: {
    blue: '#3b82f6',     // blue-500
    purple: '#8b5cf6',  // purple-500
    pink: '#f472b6',    // pink-500
  },
  
  // Couleurs de statut
  status: {
    success: '#10b981',  // emerald-500
    warning: '#f59e0b',  // amber-500
    error: '#ef4444',    // red-500
    info: '#3b82f6',     // blue-500
  },
  
  // Couleurs neutres
  neutral: {
    50: '#f9fafb',   // gray-50
    100: '#f3f4f6',  // gray-100
    200: '#e5e7eb',  // gray-200
    300: '#d1d5db',  // gray-300
    400: '#9ca3af',  // gray-400
    500: '#6b7280',  // gray-500
    600: '#4b5563',  // gray-600
    700: '#374151',  // gray-700
    800: '#1f2937',  // gray-800
    900: '#111827',  // gray-900
  },
  
  // Mode sombre (basé sur les styles dark identifiés)
  dark: {
    background: '#111827',    // gray-900
    surface: '#1f2937',       // gray-800
    card: '#374151',          // gray-700
    text: '#f9fafb',          // gray-50
    textSecondary: '#d1d5db', // gray-300
  },
  
  // Couleurs spécifiques à l'application
  app: {
    logoGreen: '#10b981',     // Couleur principale du logo
    logoGreenLight: '#4ade80', // Version claire
    logoBlue: '#3b82f6',      // Couleur secondaire du logo
  }
};

// Couleurs par défaut pour le thème clair
export const lightTheme = {
  ...colors,
  background: '#ffffff',
  surface: '#f9fafb',
  card: '#ffffff',
  text: '#111827',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  primary: colors.primary[500],
  secondary: colors.secondary.blue,
};

// Couleurs par défaut pour le thème sombre
export const darkTheme = {
  ...colors,
  background: colors.dark.background,
  surface: colors.dark.surface,
  card: colors.dark.card,
  text: colors.dark.text,
  textSecondary: colors.dark.textSecondary,
  border: '#4b5563',
  primary: colors.primary[400], // Version plus claire pour le dark mode
  secondary: colors.secondary.blue,
};

export default colors;
