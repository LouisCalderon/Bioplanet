'use client'

import { useEffect } from 'react'
import { useAuthActions } from '@/stores/authStore'

interface AuthProviderProps {
  children: React.ReactNode
}

/**
 * Provider de Autenticación
 * 
 * Este componente inicializa el store de autenticación cuando
 * la aplicación se monta. Debe envolver toda la aplicación
 * para asegurar que el estado de auth esté disponible.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const { initialize } = useAuthActions()

  useEffect(() => {
    // Inicializar el store de autenticación
    initialize()
  }, [initialize])

  return <>{children}</>
}
