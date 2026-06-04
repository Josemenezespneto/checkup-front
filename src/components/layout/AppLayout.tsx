import { Outlet, useNavigate } from 'react-router-dom';

import { useAuthStore } from '../../store/auth.store';



export function AppLayout() {
  const { user, logout } = useAuthStore();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      <aside className="w-56 shrink-0 flex flex-col border-r border-zinc-800/60 bg-zinc-950">
        <div className="px-5 py-5 border-b border-zinc-800/60">
          <span className="font-mono text-sm font-bold tracking-widest text-emerald-400 uppercase">
            Op. Checkup
          </span>
        </div>

        

        <div className="px-4 py-4 border-t border-zinc-800/60 space-y-2">
          <div className="space-y-0.5">
            <p className="text-xs text-zinc-300 font-medium truncate">
              {user?.email}
            </p>

            <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">
              {user?.role}
            </p>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="text-xs text-zinc-600 hover:text-red-400 transition-colors font-mono"
          >
            → sair
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}