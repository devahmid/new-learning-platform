/**
 * Configuration de navigation basée sur l'analyse des routes Angular
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAppStore } from '../hooks/useAppStore';

// Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import LandingScreen from '../screens/home/LandingScreen';
import HomeScreen from '../screens/home/HomeScreen';
import CoursesScreen from '../screens/courses/CoursesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';

// Types
import { RootStackParamList, TabParamList } from '../types';

// Navigation
const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const Drawer = createDrawerNavigator();

// Tab Navigator pour les utilisateurs authentifiés
const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = 'home';
              break;
            case 'CoursesTab':
              iconName = 'book';
              break;
            case 'ProfileTab':
              iconName = 'person';
              break;
            case 'AdminTab':
              iconName = 'admin-panel-settings';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#10b981', // Couleur principale Emerald
        tabBarInactiveTintColor: '#6b7280', // Couleur neutre
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#e5e7eb',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Accueil',
        }}
      />
      <Tab.Screen
        name="CoursesTab"
        component={CoursesScreen}
        options={{
          title: 'Cours',
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profil',
        }}
      />
    </Tab.Navigator>
  );
};

// Drawer Navigator pour l'admin
const AdminDrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: '#10b981',
        drawerInactiveTintColor: '#6b7280',
        drawerStyle: {
          backgroundColor: '#ffffff',
        },
      }}
    >
      <Drawer.Screen
        name="AdminDashboard"
        component={AdminDashboardScreen}
        options={{
          title: 'Dashboard',
          drawerIcon: ({ color, size }) => (
            <Icon name="dashboard" size={size} color={color} />
          ),
        }}
      />
      {/* TODO: Ajouter les autres écrans admin */}
    </Drawer.Navigator>
  );
};

// Stack Navigator principal
const RootNavigator: React.FC = () => {
  // TODO: Utiliser le store pour vérifier l'authentification
  const isAuthenticated = useAppStore((state) => state.auth.isAuthenticated);
  const user = useAppStore((state) => state.auth.user);
  const userRole = user?.role || 'user';

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#ffffff' },
      }}
    >
      {!isAuthenticated ? (
        // Navigation publique
        <>
          <Stack.Screen
            name="Landing"
            component={LandingScreen}
            options={{ title: 'Accueil' }}
          />
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ title: 'Connexion' }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: 'Inscription' }}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
            options={{ title: 'Mot de passe oublié' }}
          />
        </>
      ) : userRole === 'admin' ? (
        // Navigation admin
        <Stack.Screen
          name="AdminDashboard"
          component={AdminDrawerNavigator}
          options={{ title: 'Administration' }}
        />
      ) : (
        // Navigation utilisateur authentifié
        <Stack.Screen
          name="Home"
          component={TabNavigator}
          options={{ title: 'ArabicKids' }}
        />
      )}
    </Stack.Navigator>
  );
};

// Navigation Container principal
const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;
