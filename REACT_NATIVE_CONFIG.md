# 📱 Configuration React Native - Plateforme d'Apprentissage Arabe

## 🎯 Vue d'ensemble du projet

**Nom du projet :** ArabicKids - Plateforme d'apprentissage en ligne  
**Type :** Application mobile éducative  
**Public cible :** Enfants et parents pour l'apprentissage de l'arabe  
**Architecture actuelle :** Angular 17 + NestJS/PHP API  
**Migration vers :** React Native  

---

## 🏗️ Architecture & Structure

### Structure des dossiers React Native proposée
```
src/
├── components/           # Composants réutilisables
│   ├── common/          # Composants génériques
│   ├── forms/           # Composants de formulaires
│   ├── navigation/       # Composants de navigation
│   └── ui/              # Composants UI (buttons, cards, etc.)
├── screens/             # Écrans de l'application
│   ├── auth/            # Authentification
│   ├── home/            # Accueil et dashboard
│   ├── courses/         # Cours et leçons
│   ├── admin/           # Interface administrateur
│   └── profile/         # Profil utilisateur
├── navigation/           # Configuration de navigation
├── services/            # Services API et logique métier
├── hooks/               # Hooks personnalisés
├── utils/               # Utilitaires et helpers
├── constants/            # Constantes et configuration
├── types/               # Types TypeScript
└── assets/              # Images, icônes, polices
```

---

## 🎨 Charte Graphique & Design System

### Palette de couleurs
```typescript
const colors = {
  // Couleurs principales (basées sur l'analyse du CSS)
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
  
  // Couleurs secondaires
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
  
  // Mode sombre
  dark: {
    background: '#111827',    // gray-900
    surface: '#1f2937',       // gray-800
    card: '#374151',          // gray-700
    text: '#f9fafb',          // gray-50
    textSecondary: '#d1d5db', // gray-300
  }
};
```

### Typographie
```typescript
const typography = {
  fontFamily: {
    primary: 'Inter', // Police principale identifiée
    secondary: 'System', // Police système pour fallback
  },
  
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  }
};
```

### Espacement & Layout
```typescript
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};
```

---

## 🚀 Fonctionnalités Principales

### 1. Authentification & Gestion des utilisateurs
- **Connexion/Inscription** : Email + mot de passe
- **Rôles** : Parent, Enfant, Admin
- **Validation des comptes** : Système d'approbation par admin
- **Gestion des profils** : Profils parent et enfant séparés
- **Mot de passe oublié** : Reset par email

### 2. Gestion des enfants
- **Sélection d'enfant** : Modal de sélection pour les parents
- **Profil enfant** : Informations détaillées, niveau, classe
- **Classes** : Système de classes avec couleurs et niveaux
- **Validation** : Statut d'approbation des enfants

### 3. Système de cours
- **Matières** : Arabe, Religion, Calligraphie, etc.
- **Niveaux** : Débutant, Intermédiaire, Avancé
- **Leçons** : Contenu vidéo, PDF, mind maps
- **Progression** : Suivi des leçons complétées
- **Quiz** : Questions à choix multiples avec résultats

### 4. Interface administrateur
- **Dashboard** : Vue d'ensemble des statistiques
- **Gestion des utilisateurs** : Parents et enfants
- **Gestion des cours** : Création, modification, suppression
- **Constructeur de cours** : Outil avancé de création
- **Analytics** : Statistiques et rapports
- **Gestion des paiements** : Suivi des abonnements

### 5. Fonctionnalités avancées
- **Chat en temps réel** : Communication avec Socket.io
- **Notifications** : Système de notifications push
- **Calendrier** : Planning des cours
- **Paiements** : Intégration Stripe
- **Mode sombre** : Thème sombre/clair
- **Support** : Bouton de support flottant

---

## 📱 Écrans & Navigation

### Structure de navigation
```typescript
const navigationStructure = {
  // Navigation publique
  public: [
    { name: 'Landing', component: 'LandingScreen' },
    { name: 'Login', component: 'LoginScreen' },
    { name: 'Register', component: 'RegisterScreen' },
    { name: 'ForgotPassword', component: 'ForgotPasswordScreen' },
    { name: 'Contact', component: 'ContactScreen' },
    { name: 'Pricing', component: 'PricingScreen' },
  ],
  
  // Navigation authentifiée
  authenticated: [
    { name: 'Home', component: 'HomeScreen' },
    { name: 'Subjects', component: 'SubjectsScreen' },
    { name: 'Courses', component: 'CoursesScreen' },
    { name: 'Lessons', component: 'LessonsScreen' },
    { name: 'Quiz', component: 'QuizScreen' },
    { name: 'Calendar', component: 'CalendarScreen' },
    { name: 'Profile', component: 'ProfileScreen' },
    { name: 'Messaging', component: 'MessagingScreen' },
  ],
  
  // Navigation admin
  admin: [
    { name: 'AdminDashboard', component: 'AdminDashboardScreen' },
    { name: 'UsersManagement', component: 'UsersManagementScreen' },
    { name: 'CoursesManagement', component: 'CoursesManagementScreen' },
    { name: 'CourseBuilder', component: 'CourseBuilderScreen' },
    { name: 'Analytics', component: 'AnalyticsScreen' },
    { name: 'Payments', component: 'PaymentsScreen' },
  ],
};
```

---

## 🔧 Services & API

### Configuration API
```typescript
const apiConfig = {
  baseUrl: 'https://centre-culturel-olivier.com/api',
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
    },
    users: {
      profile: '/users/profile',
      children: '/users/children',
      update: '/users/update',
    },
    courses: {
      list: '/courses',
      detail: '/courses/:id',
      lessons: '/courses/:id/lessons',
      enroll: '/courses/:id/enroll',
    },
    admin: {
      users: '/admin/users',
      courses: '/admin/courses',
      stats: '/admin/stats',
    },
  },
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};
```

### Services principaux
- **AuthService** : Gestion de l'authentification
- **UserService** : Gestion des utilisateurs et profils
- **CourseService** : Gestion des cours et leçons
- **QuizService** : Gestion des quiz et résultats
- **ChatService** : Communication en temps réel
- **NotificationService** : Notifications push
- **PaymentService** : Gestion des paiements

---

## 📦 Dépendances React Native

### Dépendances principales
```json
{
  "dependencies": {
    "@react-navigation/native": "^6.1.0",
    "@react-navigation/stack": "^6.3.0",
    "@react-navigation/bottom-tabs": "^6.5.0",
    "@react-navigation/drawer": "^6.6.0",
    "react-native-screens": "^3.25.0",
    "react-native-safe-area-context": "^4.7.0",
    "react-native-gesture-handler": "^2.12.0",
    "react-native-reanimated": "^3.5.0",
    "react-native-vector-icons": "^10.0.0",
    "react-native-video": "^5.2.0",
    "react-native-pdf": "^6.7.0",
    "react-native-webview": "^13.6.0",
    "react-native-async-storage": "^1.19.0",
    "react-native-keychain": "^8.1.0",
    "react-native-push-notification": "^8.1.0",
    "react-native-calendars": "^1.1300.0",
    "react-native-chart-kit": "^6.12.0",
    "socket.io-client": "^4.8.1",
    "react-query": "^3.39.0",
    "zustand": "^4.4.0",
    "react-hook-form": "^7.45.0",
    "react-native-svg": "^13.14.0",
    "react-native-linear-gradient": "^2.8.0",
    "react-native-modal": "^13.0.0",
    "react-native-toast-message": "^2.1.0"
  }
}
```

### Dépendances de développement
```json
{
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-native": "^0.72.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.45.0",
    "prettier": "^3.0.0",
    "react-native-flipper": "^0.212.0",
    "metro-react-native-babel-preset": "^0.76.0"
  }
}
```

---

## 🎯 Composants UI Réutilisables

### Composants de base
- **Button** : Boutons avec variants (primary, secondary, outline)
- **Input** : Champs de saisie avec validation
- **Card** : Cartes avec ombres et bordures arrondies
- **Modal** : Modales avec animations
- **Loading** : Indicateurs de chargement
- **Toast** : Notifications toast
- **Badge** : Badges de statut
- **ProgressBar** : Barres de progression
- **Avatar** : Avatars utilisateurs
- **Icon** : Système d'icônes unifié

### Composants spécialisés
- **ChildSelector** : Sélecteur d'enfant avec modal
- **CourseCard** : Carte de cours avec progression
- **LessonItem** : Élément de leçon avec statut
- **QuizQuestion** : Question de quiz interactive
- **VideoPlayer** : Lecteur vidéo personnalisé
- **PDFViewer** : Visualiseur PDF
- **Calendar** : Calendrier des cours
- **ChatBubble** : Bulle de chat
- **SupportButton** : Bouton de support flottant

---

## 🔐 Gestion d'état

### Architecture proposée
```typescript
// Store principal avec Zustand
interface AppState {
  // Authentification
  auth: {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
  };
  
  // Sélection d'enfant
  child: {
    selectedChild: User | null;
    children: User[];
  };
  
  // Cours et progression
  courses: {
    courses: Course[];
    currentCourse: Course | null;
    progress: Progress[];
  };
  
  // Interface
  ui: {
    theme: 'light' | 'dark';
    loading: boolean;
    notifications: Notification[];
  };
}
```

---

## 📱 Fonctionnalités mobiles spécifiques

### Fonctionnalités natives
- **Notifications push** : Rappels de cours, nouvelles leçons
- **Stockage local** : Cache des cours, progression offline
- **Caméra** : Prise de photos pour les exercices
- **Partage** : Partage de progression, certificats
- **Mode hors ligne** : Accès aux cours téléchargés
- **Biométrie** : Authentification par empreinte/Face ID
- **Deep linking** : Liens directs vers cours/leçons

### Optimisations mobiles
- **Lazy loading** : Chargement progressif des contenus
- **Image optimization** : Compression et cache des images
- **Video streaming** : Streaming adaptatif des vidéos
- **Offline sync** : Synchronisation des données offline
- **Performance** : Optimisation des animations et transitions

---

## 🧪 Tests & Qualité

### Structure de tests
```
__tests__/
├── components/          # Tests des composants
├── screens/            # Tests des écrans
├── services/           # Tests des services
├── utils/              # Tests des utilitaires
└── e2e/                # Tests end-to-end
```

### Outils de qualité
- **ESLint** : Linting du code
- **Prettier** : Formatage du code
- **Jest** : Tests unitaires
- **Detox** : Tests E2E
- **Flipper** : Debugging et profiling

---

## 🚀 Plan de migration

### Phase 1 : Setup & Authentification
1. Configuration du projet React Native
2. Setup de la navigation
3. Implémentation de l'authentification
4. Gestion des utilisateurs et rôles

### Phase 2 : Interface utilisateur
1. Système de design et composants UI
2. Écrans principaux (Home, Courses, Profile)
3. Mode sombre/clair
4. Responsive design

### Phase 3 : Fonctionnalités principales
1. Système de cours et leçons
2. Quiz et évaluations
3. Progression et statistiques
4. Gestion des enfants

### Phase 4 : Fonctionnalités avancées
1. Chat en temps réel
2. Notifications push
3. Calendrier et planning
4. Paiements et abonnements

### Phase 5 : Interface admin
1. Dashboard administrateur
2. Gestion des utilisateurs
3. Gestion des cours
4. Analytics et rapports

### Phase 6 : Optimisations
1. Performance et optimisations
2. Tests et qualité
3. Déploiement et distribution
4. Monitoring et analytics

---

## 📋 Checklist de migration

### Prérequis
- [ ] Analyse complète de l'API existante
- [ ] Documentation des endpoints
- [ ] Mapping des fonctionnalités Angular → React Native
- [ ] Design system et composants UI
- [ ] Architecture de navigation

### Développement
- [ ] Setup du projet React Native
- [ ] Configuration de la navigation
- [ ] Implémentation des services API
- [ ] Création des composants UI
- [ ] Développement des écrans
- [ ] Tests unitaires et E2E

### Déploiement
- [ ] Configuration des builds
- [ ] Tests sur différents appareils
- [ ] Optimisation des performances
- [ ] Déploiement sur stores
- [ ] Monitoring et analytics

---

## 📞 Support & Maintenance

### Documentation
- Documentation technique complète
- Guide de contribution
- API documentation
- Changelog et releases

### Monitoring
- Crash reporting (Crashlytics)
- Analytics utilisateurs
- Performance monitoring
- Error tracking

---

*Ce fichier de configuration servira de référence pour chaque implémentation de fonctionnalité dans l'application React Native.*
