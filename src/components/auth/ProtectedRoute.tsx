'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/stores/authStore'

interface ProtectedRouteProps {
  children: React.ReactNode
  /**
   * Roles permitidos para acceder a esta ruta
   * Si no se especifica, cualquier usuario autenticado puede acceder
   */
  allowedRoles?: string[]
  /**
   * URL a la que redirigir si no tiene permisos
   */
  redirectTo?: string
}

/**
 * Componente para proteger rutas
 * 
 * Verifica que el usuario esté autenticado y tenga los permisos necesarios.
 * Si no cumple los requisitos, redirige al login o a la página especificada.
 */
export default function ProtectedRoute({ 
  children, 
  allowedRoles = [], 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const router = useRouter()
  const { isAuthenticated, userRole, isLoading, isInitialized } = useAuth()

  useEffect(() => {
    // Esperar a que se inicialice el store de auth
    if (!isInitialized || isLoading) {
      return
    }

    // Si no está autenticado, redirigir al login
    if (!isAuthenticated) {
      router.push(redirectTo)
      return
    }

    // Si se especificaron roles permitidos, verificar que el usuario tenga uno de ellos
    if (allowedRoles.length > 0 && userRole && !allowedRoles.includes(userRole)) {
      // Redirigir a una página de acceso denegado o al login
      router.push('/unauthorized')
      return
    }
  }, [isAuthenticated, userRole, isLoading, isInitialized, allowedRoles, redirectTo, router])

  // Mostrar loading mientras se verifica la autenticación
  if (!isInitialized || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  // Si no está autenticado, no mostrar nada (se redirigirá)
  if (!isAuthenticated) {
    return null
  }

  // Si no tiene los roles necesarios, no mostrar nada (se redirigirá)
  if (allowedRoles.length > 0 && userRole && !allowedRoles.includes(userRole)) {
    return null
  }

  // Si todo está bien, mostrar el contenido protegido
  return <>{children}</>
}
