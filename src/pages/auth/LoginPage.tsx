import { Button, Card, Input } from '@heroui/react';
import { useState } from 'react';
import type React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch {
      setError('E-mail ou senha inválidos.');
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 px-4">
      <Card className="w-full max-w-md border border-zinc-800 bg-zinc-900/80 text-zinc-100">
        <Card.Header className="block space-y-1 px-6 pt-6">
          <h1 className="text-xl font-semibold">Operational Checkup</h1>
          <p className="text-sm text-zinc-500">Acesse sua conta operacional.</p>
        </Card.Header>
        <Card.Content className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              variant="primary"
            />
            <Input
              className={"ml-5"}
              placeholder="Senha"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              variant="primary"
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <Button type="submit" variant="primary" isPending={isLoading} className="w-full">
              Entrar
            </Button>
          </form>
        </Card.Content>
      </Card>
    </main>
  );
}
