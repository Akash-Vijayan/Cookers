'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      router.replace('/admin');
    }
  }, [user, router]);

  const visibleError = user && user.role !== 'ADMIN'
    ? 'This account does not have admin access.'
    : error;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    if (!result.success) {
      setError(result.error || 'Unable to sign in.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <section className="w-full max-w-md space-y-8 rounded-2xl border border-border bg-card p-8 shadow-xl">
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex rounded-2xl bg-carmine p-3 text-bone shadow-lg">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-brass">DD Cookers</p>
          <h1 className="mt-2 text-3xl font-extrabold text-foreground">Admin Sign In</h1>
          <p className="mt-2 text-sm text-foreground/70">Access the management dashboard.</p>
        </div>

        {visibleError && (
          <p role="alert" className="rounded-xl border border-carmine/30 bg-carmine/10 p-3 text-sm text-carmine">
            {visibleError}
          </p>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-xs font-bold uppercase text-brass">
              Email Address
            </label>
            <div className="relative">
              <Mail aria-hidden="true" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brass/60" />
              <input
                id="admin-email"
                autoComplete="username"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-xs font-bold uppercase text-brass">
              Password
            </label>
            <div className="relative">
              <LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brass/60" />
              <input
                id="admin-password"
                autoComplete="current-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-carmine px-4 py-3 font-bold text-bone shadow transition hover:bg-carmine/90 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Admin'}
          </button>
        </form>

        <Link href="/" className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground/70 transition hover:text-brass">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Return to the customer site
        </Link>
      </section>
    </main>
  );
}