'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Loader2, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { VitalsLine } from '@/components/shared/vitals-line';
import { authApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import { setToken } from '@/lib/auth/token';
import { loginSchema, type LoginFormValues } from '@/lib/validators/auth';

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const mutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ data }) => {
      setToken(data.token);
      queryClient.setQueryData(['auth', 'me'], data.user);
      toast.success(`Welcome back, ${data.user.name.split(' ')[0]}`);
      const redirectTo = searchParams.get('from') || '/dashboard';
      router.push(redirectTo);
    },
    onError: (err) => {
      const message = err instanceof ApiClientError ? err.message : 'Something went wrong. Please try again.';
      toast.error(message);
    },
  });

  function onSubmit(values: LoginFormValues) {
    mutation.mutate(values);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6" />
          <span className="font-display text-xl font-semibold tracking-tight">Vitals</span>
        </div>

        <div className="space-y-6">
          <VitalsLine className="h-16 w-full text-primary-foreground/70" />
          <div className="max-w-sm space-y-3">
            <p className="font-display text-3xl font-semibold leading-snug tracking-tight">
              One record. Every doctor, every patient, always current.
            </p>
            <p className="text-sm text-primary-foreground/70">
              Search, filter, and track patient care across your hospital network from a single
              admin console.
            </p>
          </div>
        </div>

        <p className="text-xs text-primary-foreground/50">Doctor-Patient Management Portal</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-2 lg:hidden">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="h-6 w-6" />
              <span className="font-display text-xl font-semibold tracking-tight">Vitals</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="text-sm text-muted-foreground">Enter your admin credentials to access the portal.</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="admin@portal.com" autoComplete="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel>Password</FormLabel>
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    <FormControl>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={mutation.isPending}>
                {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Sign in
              </Button>
            </form>
          </Form>

          <p className="text-center text-xs text-muted-foreground">
            Seeded admin: <span className="font-mono">admin@portal.com</span> — set via the API's <span className="font-mono">.env</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
