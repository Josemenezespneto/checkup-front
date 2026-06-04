export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  OPERATOR = 'OPERATOR',
  MAINTENANCE = 'MAINTENANCE',
  VIEWER = 'VIEWER',
}

export interface JwtPayload {
  sub: number;
  email: string;
  role: UserRole;
  clientId?: number;
  iat: number;
  exp: number;
}

export interface AuthTokens {
  accessToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  clientId?: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
