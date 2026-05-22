import React, { useEffect } from 'react';
import AppNavigation from './navigation/AppNavigation';
import { initDB } from './services/database';

export default function App() {
  useEffect(() => {
    initDB()
      .then(() => console.log('Base de données initialisée'))
      .catch(err => console.error('Erreur DB :', err));
  }, []);

  return <AppNavigation />;
}