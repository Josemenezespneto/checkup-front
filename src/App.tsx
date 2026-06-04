import { useEffect } from 'react';
import { AppRouter } from './routes/router';
import { useAuthStore } from './store/auth.store';

export function App() {
  const rehydrate = useAuthStore((state) => state.rehydrate);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    rehydrate();

    const handleUnauthorized = () => {
      logout();
      if (window.location.pathname !== '/login') window.location.replace('/login');
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [logout, rehydrate]);

  return <AppRouter />;
}
