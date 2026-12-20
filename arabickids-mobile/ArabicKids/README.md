# 📱 ArabicKids Mobile - React Native

Application mobile React Native pour la plateforme d'apprentissage ArabicKids, basée sur l'analyse complète du frontend Angular existant.

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- React Native CLI
- Android Studio / Xcode
- CocoaPods (pour iOS)

### Installation
```bash
# Installer les dépendances
npm install

# iOS uniquement - Installer les pods
cd ios && pod install && cd ..

# Démarrer Metro
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS
npm run ios
```

## 📁 Structure du projet

```
src/
├── components/           # Composants réutilisables
│   ├── common/          # Composants génériques
│   ├── forms/           # Composants de formulaires
│   ├── navigation/       # Composants de navigation
│   └── ui/              # Composants UI (Button, Input, Card, etc.)
├── screens/             # Écrans de l'application
│   ├── auth/            # Authentification (Login, Register)
│   ├── home/            # Accueil et dashboard
│   ├── courses/         # Cours et leçons
│   ├── admin/           # Interface administrateur
│   └── profile/         # Profil utilisateur
├── navigation/           # Configuration de navigation
├── services/            # Services API et logique métier
├── hooks/               # Hooks personnalisés (useAppStore)
├── utils/               # Utilitaires et helpers
├── constants/            # Constantes (colors, typography, api)
├── types/               # Types TypeScript
└── assets/              # Images, icônes, polices
```

## 🎨 Design System

### Couleurs
- **Primaire** : Emerald (#10b981) - Couleur principale identifiée
- **Secondaires** : Blue (#3b82f6), Purple (#8b5cf6), Pink (#f472b6)
- **Mode sombre** : Support complet avec thème adaptatif

### Typographie
- **Police principale** : Inter (Google Fonts)
- **Tailles** : xs (12px) à 5xl (48px)
- **Poids** : light (300) à extrabold (800)

### Composants UI
- **Button** : Variants (primary, secondary, outline, ghost)
- **Input** : Avec validation et gestion d'erreurs
- **Card** : Avec ombres et bordures arrondies
- **Modal** : Avec animations
- **Loading** : Indicateurs de chargement

## 🔧 Fonctionnalités implémentées

### ✅ Phase 1 - Setup & Authentification
- [x] Configuration du projet React Native
- [x] Setup de la navigation (Stack, Tab, Drawer)
- [x] Système de design complet
- [x] Store Zustand avec persistance
- [x] Écran de connexion fonctionnel
- [x] Types TypeScript complets

### 🚧 Phase 2 - Interface utilisateur (En cours)
- [ ] Écrans d'authentification (Register, ForgotPassword)
- [ ] Écran d'accueil et dashboard
- [ ] Composants UI avancés
- [ ] Mode sombre/clair

### 📋 Phase 3 - Fonctionnalités principales (À venir)
- [ ] Système de cours et leçons
- [ ] Quiz et évaluations
- [ ] Progression et statistiques
- [ ] Gestion des enfants

### 🚀 Phase 4 - Fonctionnalités avancées (À venir)
- [ ] Chat en temps réel
- [ ] Notifications push
- [ ] Calendrier et planning
- [ ] Paiements et abonnements

### 👑 Phase 5 - Interface admin (À venir)
- [ ] Dashboard administrateur
- [ ] Gestion des utilisateurs
- [ ] Gestion des cours
- [ ] Analytics et rapports

## 🔌 API Configuration

L'application se connecte à l'API PHP existante :
- **Base URL** : `https://centre-culturel-olivier.com/api`
- **Authentification** : JWT Token
- **Endpoints** : Identiques à l'API Angular existante

## 📱 Navigation

### Structure de navigation
- **Publique** : Landing, Login, Register, ForgotPassword
- **Authentifiée** : Home (Tab), Courses, Profile
- **Admin** : Dashboard (Drawer), Users, Courses Management

### Guards
- **AuthGuard** : Vérification de l'authentification
- **AdminGuard** : Vérification du rôle admin
- **ChildGuard** : Vérification de la sélection d'enfant

## 🗄️ Gestion d'état

Utilise Zustand avec persistance AsyncStorage :
- **Auth** : Authentification et utilisateur
- **Child** : Sélection d'enfant et liste des enfants
- **Courses** : Cours, progression, cours actuel
- **UI** : Thème, loading, notifications

## 🧪 Tests

```bash
# Tests unitaires
npm test

# Tests E2E (à configurer)
npm run test:e2e
```

## 📦 Dépendances principales

- **Navigation** : @react-navigation/native, @react-navigation/stack
- **État** : zustand
- **Requêtes** : @tanstack/react-query
- **Formulaires** : react-hook-form
- **UI** : react-native-vector-icons, react-native-linear-gradient
- **Stockage** : @react-native-async-storage/async-storage

## 🚀 Déploiement

### Android
```bash
# Build de production
cd android && ./gradlew assembleRelease
```

### iOS
```bash
# Build de production
cd ios && xcodebuild -workspace ArabicKids.xcworkspace -scheme ArabicKids -configuration Release
```

## 📋 Checklist de migration

### ✅ Terminé
- [x] Analyse complète du frontend Angular
- [x] Création du fichier de configuration React Native
- [x] Setup du projet React Native
- [x] Configuration de la navigation
- [x] Implémentation du système de design
- [x] Création du store Zustand
- [x] Écran de connexion fonctionnel

### 🚧 En cours
- [ ] Écrans d'authentification complets
- [ ] Écrans principaux de l'application
- [ ] Intégration API complète

### 📋 À venir
- [ ] Tests unitaires et E2E
- [ ] Optimisations de performance
- [ ] Déploiement sur stores
- [ ] Monitoring et analytics

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

---

*Basé sur l'analyse complète du frontend Angular existant - Voir REACT_NATIVE_CONFIG.md pour plus de détails*