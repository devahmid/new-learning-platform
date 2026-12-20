export const environment = {
  production: false,
  apiUrl: '/api', // Utilise le proxy local défini dans proxy.conf.json
  apiType: 'php',
  corsEnabled: true,
  // Configuration pour développement avec CORS
  httpOptions: {
    withCredentials: false,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  },
};
