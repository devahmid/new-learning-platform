/**
 * Store principal avec Zustand basé sur l'analyse de l'architecture Angular
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState, Course, Lesson, Progress } from '../types';

// Interface du store principal
interface AppState {
  // Authentification
  auth: AuthState;
  
  // Sélection d'enfant (fonctionnalité identifiée dans le frontend)
  child: {
    selectedChild: User | null;
    children: User[];
    loading: boolean;
  };
  
  // Cours et progression
  courses: {
    courses: Course[];
    currentCourse: Course | null;
    progress: Progress[];
    loading: boolean;
  };
  
  // Interface utilisateur
  ui: {
    theme: 'light' | 'dark';
    loading: boolean;
    notifications: any[];
  };
  
  // Actions d'authentification
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: any) => Promise<void>;
  
  // Actions pour les enfants
  setSelectedChild: (child: User | null) => void;
  loadChildren: () => Promise<void>;
  
  // Actions pour les cours
  loadCourses: () => Promise<void>;
  setCurrentCourse: (course: Course | null) => void;
  updateProgress: (lessonId: number, completed: boolean) => void;
  
  // Actions UI
  toggleTheme: () => void;
  setLoading: (loading: boolean) => void;
  addNotification: (notification: any) => void;
  removeNotification: (id: string) => void;
}

// Store principal
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // État initial
      auth: {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,
      },
      
      child: {
        selectedChild: null,
        children: [],
        loading: false,
      },
      
      courses: {
        courses: [],
        currentCourse: null,
        progress: [],
        loading: false,
      },
      
      ui: {
        theme: 'light',
        loading: false,
        notifications: [],
      },
      
      // Actions d'authentification
      login: async (email: string, password: string) => {
        set((state) => ({
          auth: { ...state.auth, loading: true, error: null },
        }));
        
        try {
          // TODO: Implémenter l'appel API
          const response = await fetch('https://centre-culturel-olivier.com/api/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
          });
          
          if (!response.ok) {
            throw new Error('Échec de la connexion');
          }
          
          const data = await response.json();
          
          set((state) => ({
            auth: {
              isAuthenticated: true,
              user: data.user,
              token: data.token,
              loading: false,
              error: null,
            },
          }));
        } catch (error) {
          set((state) => ({
            auth: {
              ...state.auth,
              loading: false,
              error: error instanceof Error ? error.message : 'Erreur de connexion',
            },
          }));
        }
      },
      
      logout: () => {
        set({
          auth: {
            isAuthenticated: false,
            user: null,
            token: null,
            loading: false,
            error: null,
          },
          child: {
            selectedChild: null,
            children: [],
            loading: false,
          },
          courses: {
            courses: [],
            currentCourse: null,
            progress: [],
            loading: false,
          },
        });
      },
      
      register: async (userData: any) => {
        set((state) => ({
          auth: { ...state.auth, loading: true, error: null },
        }));
        
        try {
          // TODO: Implémenter l'appel API
          const response = await fetch('https://centre-culturel-olivier.com/api/auth/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
          });
          
          if (!response.ok) {
            throw new Error('Échec de l\'inscription');
          }
          
          const data = await response.json();
          
          set((state) => ({
            auth: {
              isAuthenticated: true,
              user: data.user,
              token: data.token,
              loading: false,
              error: null,
            },
          }));
        } catch (error) {
          set((state) => ({
            auth: {
              ...state.auth,
              loading: false,
              error: error instanceof Error ? error.message : 'Erreur d\'inscription',
            },
          }));
        }
      },
      
      // Actions pour les enfants
      setSelectedChild: (child: User | null) => {
        set((state) => ({
          child: { ...state.child, selectedChild: child },
        }));
      },
      
      loadChildren: async () => {
        set((state) => ({
          child: { ...state.child, loading: true },
        }));
        
        try {
          // TODO: Implémenter l'appel API
          const response = await fetch('https://centre-culturel-olivier.com/api/users/children', {
            headers: {
              'Authorization': `Bearer ${get().auth.token}`,
            },
          });
          
          if (!response.ok) {
            throw new Error('Erreur lors du chargement des enfants');
          }
          
          const data = await response.json();
          
          set((state) => ({
            child: {
              ...state.child,
              children: data.children,
              loading: false,
            },
          }));
        } catch (error) {
          set((state) => ({
            child: { ...state.child, loading: false },
          }));
        }
      },
      
      // Actions pour les cours
      loadCourses: async () => {
        set((state) => ({
          courses: { ...state.courses, loading: true },
        }));
        
        try {
          // TODO: Implémenter l'appel API
          const response = await fetch('https://centre-culturel-olivier.com/api/courses', {
            headers: {
              'Authorization': `Bearer ${get().auth.token}`,
            },
          });
          
          if (!response.ok) {
            throw new Error('Erreur lors du chargement des cours');
          }
          
          const data = await response.json();
          
          set((state) => ({
            courses: {
              ...state.courses,
              courses: data.courses,
              loading: false,
            },
          }));
        } catch (error) {
          set((state) => ({
            courses: { ...state.courses, loading: false },
          }));
        }
      },
      
      setCurrentCourse: (course: Course | null) => {
        set((state) => ({
          courses: { ...state.courses, currentCourse: course },
        }));
      },
      
      updateProgress: (lessonId: number, completed: boolean) => {
        set((state) => ({
          courses: {
            ...state.courses,
            progress: state.courses.progress.map((p) =>
              p.lessonId === lessonId ? { ...p, completed } : p
            ),
          },
        }));
      },
      
      // Actions UI
      toggleTheme: () => {
        set((state) => ({
          ui: {
            ...state.ui,
            theme: state.ui.theme === 'light' ? 'dark' : 'light',
          },
        }));
      },
      
      setLoading: (loading: boolean) => {
        set((state) => ({
          ui: { ...state.ui, loading },
        }));
      },
      
      addNotification: (notification: any) => {
        set((state) => ({
          ui: {
            ...state.ui,
            notifications: [...state.ui.notifications, notification],
          },
        }));
      },
      
      removeNotification: (id: string) => {
        set((state) => ({
          ui: {
            ...state.ui,
            notifications: state.ui.notifications.filter((n) => n.id !== id),
          },
        }));
      },
    }),
    {
      name: 'arabickids-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        auth: {
          isAuthenticated: state.auth.isAuthenticated,
          user: state.auth.user,
          token: state.auth.token,
        },
        child: {
          selectedChild: state.child.selectedChild,
        },
        ui: {
          theme: state.ui.theme,
        },
      }),
    }
  )
);

export default useAppStore;
