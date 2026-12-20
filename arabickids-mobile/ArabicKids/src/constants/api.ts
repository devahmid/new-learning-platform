/**
 * Configuration API basée sur l'analyse du frontend Angular
 * Utilise l'API PHP identifiée dans environment.ts
 */

export const apiConfig = {
  baseUrl: 'https://centre-culturel-olivier.com/api',
  
  endpoints: {
    // Authentification
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
      forgotPassword: '/auth/forgot-password',
      resetPassword: '/auth/reset-password',
    },
    
    // Utilisateurs
    users: {
      profile: '/users/profile',
      children: '/users/children',
      update: '/users/update',
      delete: '/users/delete',
    },
    
    // Cours
    courses: {
      list: '/courses',
      detail: '/courses/:id',
      lessons: '/courses/:id/lessons',
      enroll: '/courses/:id/enroll',
      unenroll: '/courses/:id/unenroll',
      progress: '/courses/:id/progress',
    },
    
    // Leçons
    lessons: {
      detail: '/lessons/:id',
      complete: '/lessons/:id/complete',
      progress: '/lessons/:id/progress',
    },
    
    // Quiz
    quiz: {
      detail: '/quiz/:id',
      submit: '/quiz/:id/submit',
      results: '/quiz/:id/results',
    },
    
    // Admin
    admin: {
      users: '/admin/users',
      courses: '/admin/courses',
      stats: '/admin/stats',
      payments: '/admin/payments',
      assignments: '/admin/assignments',
    },
    
    // Chat et messages
    messaging: {
      messages: '/messages',
      send: '/messages/send',
      conversations: '/conversations',
    },
    
    // Paiements
    payments: {
      create: '/payments/create',
      webhook: '/payments/webhook',
      history: '/payments/history',
    },
    
    // Upload
    upload: {
      image: '/upload/image',
      video: '/upload/video',
      pdf: '/upload/pdf',
    },
  },
  
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  
  timeout: 10000, // 10 secondes
};

export default apiConfig;
