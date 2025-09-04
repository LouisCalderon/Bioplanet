'use client'

import { useState } from 'react'
import { useCurrentUser, useSignIn, useSignUp, useSignOut } from '@/hooks/useAuth'

export function AuthExample() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  const { data: user, isLoading: userLoading, error: userError } = useCurrentUser()
  const signInMutation = useSignIn()
  const signUpMutation = useSignUp()
  const signOutMutation = useSignOut()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (isSignUp) {
      await signUpMutation.mutateAsync({ email, password })
    } else {
      await signInMutation.mutateAsync({ email, password })
    }
  }

  if (userLoading) {
    return <div className="p-4">Cargando usuario...</div>
  }

  if (userError) {
    return <div className="p-4 text-red-500">Error: {userError.message}</div>
  }

  if (user) {
    return (
      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-bold mb-4">Usuario autenticado</h2>
        <p className="mb-2">Email: {user.email}</p>
        <p className="mb-4">ID: {user.id}</p>
        <button
          onClick={() => signOutMutation.mutate()}
          disabled={signOutMutation.isPending}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
        >
          {signOutMutation.isPending ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </div>
    )
  }

  return (
    <div className="p-4 border rounded-lg max-w-md">
      <h2 className="text-xl font-bold mb-4">
        {isSignUp ? 'Registrarse' : 'Iniciar sesión'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={signInMutation.isPending || signUpMutation.isPending}
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
        >
          {signInMutation.isPending || signUpMutation.isPending
            ? 'Procesando...'
            : isSignUp
            ? 'Registrarse'
            : 'Iniciar sesión'}
        </button>
      </form>
      
      <button
        onClick={() => setIsSignUp(!isSignUp)}
        className="w-full mt-4 text-blue-500 hover:underline"
      >
        {isSignUp ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
      </button>
      
      {(signInMutation.error || signUpMutation.error) && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
          Error: {(signInMutation.error || signUpMutation.error)?.message}
        </div>
      )}
    </div>
  )
}
