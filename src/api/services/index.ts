import { api } from '..';

import type {
  AuthTokens,
  LoginCredentials,
  User,
} from '../../types';

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthTokens> {
    const { data } = await api.post<AuthTokens>('/login', credentials);
    return data;
  },

  async me(): Promise<User> {
    const { data } = await api.get<User>('/me');
    return data;
  },
};