import { Suspense } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';
import type { UserRole } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';


export function AuthGuard() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export function GuestGuard() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

interface RoleGuardProps {
  roles: UserRole[];
}

export function RoleGuard({ roles }: RoleGuardProps) {
  const { isAuthenticated, hasRole } = useAuthStore();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!hasRole(...roles)) return <Navigate to="/403" replace />;

  return <Outlet />;
}

export function SuspenseOutlet() {
  return (
    <Suspense fallback={<LoadingSpinner fullscreen />}>
      <Outlet />
    </Suspense>
  );
}

export function ForbiddenPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-4 p-8">
      <span className="text-5xl font-mono font-bold text-zinc-700">403</span>
      <h1 className="text-lg font-semibold text-zinc-300">Acesso não permitido</h1>
      <p className="text-sm text-zinc-600 font-mono text-center max-w-xs">
        Seu perfil <span className="text-zinc-400">{user?.role}</span> não tem
        permissão para acessar esta página.
      </p>
      <button
        onClick={() => navigate('/', { replace: true })}
        className="mt-2 px-4 py-2 text-xs font-mono rounded-lg border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-colors"
      >
        ← voltar ao início
      </button>
    </div>
  );
}