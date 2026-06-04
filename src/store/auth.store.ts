import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';
import { tokenStorage } from '../api';
import { authApi } from '../api/services';
import type { JwtPayload, LoginCredentials, UserRole } from '../types';

interface AuthState {
  user: JwtPayload | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  rehydrate: () => void;
  hasRole: (...roles: UserRole[]) => boolean;
}

function decodeValidToken(token: string) {
  const user = jwtDecode<JwtPayload>(token);
  return user.exp * 1000 > Date.now() ? user : null;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const { accessToken } = await authApi.login(credentials);
      const user = decodeValidToken(accessToken);

      if (!user) throw new Error('Token expirado ou inválido.');

      tokenStorage.set(accessToken);
      set({ user, isAuthenticated: true });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    tokenStorage.clear();
    set({ user: null, isAuthenticated: false });
  },

  rehydrate: () => {
    const token = tokenStorage.get();
    if (!token) return;

    try {
      const user = decodeValidToken(token);
      if (!user) {
        tokenStorage.clear();
        return;
      }

      set({ user, isAuthenticated: true });
    } catch {
      tokenStorage.clear();
    }
  },

  hasRole: (...roles) => {
    const user = get().user;
    return !!user && roles.includes(user.role);
  },
}));
