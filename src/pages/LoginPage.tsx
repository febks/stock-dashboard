import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { PasswordInput } from '@/components/PasswordInput'
import { Moon, Sun } from 'lucide-react'
import { api } from '../api/client'
import { useAuthStore } from '../store/authStore'
import { useTheme } from '../hooks/useTheme'
import type { User } from '../types'

interface LoginResponse {
  token: string
  user: User
}

interface LoginPageProps {
  onGoToRegister: () => void
}

export function LoginPage({ onGoToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const setAuth = useAuthStore((s) => s.setAuth)
  const { theme, toggleTheme } = useTheme()

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const res = await api.post<LoginResponse>('/auth/login', { email, password })
      return res.data
    },
    onSuccess: ({ token, user }) => {
      setAuth(token, user)
    },
  })

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    mutate()
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4">
      {/* Theme toggle */}
      <Button
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        className="absolute top-4 right-4"
      >
        {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>

      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Stock Dashboard</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <Alert variant="destructive">
                {(error as { response?: { data?: { message?: string } } })
                  .response?.data?.message ?? 'Invalid email or password.'}
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? 'Signing in…' : 'Sign in'}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={onGoToRegister}
                className="text-primary underline-offset-4 hover:underline"
              >
                Create account
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
