import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/stores/authStore'

interface UseProtectedRouteOptions {
  /**
   * Roles permitidos para acceder a esta ruta
   * Si no se especifica, cualquier usuario autenticado puede acceder
   */
  allowedRoles?: string[]
  
  /**
   * URL a la que redirigir si no está autenticado
   */
  redirectTo?: string
  
  /**
   * URL a la que redirigir si no tiene permisos
   */
  unauthorizedRedirectTo?: string
}

/**
 * Hook para proteger rutas
 * 
 * Este hook verifica la autenticación y permisos del usuario.
 * Redirige automáticamente si no cumple los requisitos.
 * 
 * @param options - Opciones de configuración
 * @returns Estado de la verificación
 */
export function useProtectedRoute(options: UseProtectedRouteOptions = {}) {
  const {
    allowedRoles = [],
    redirectTo = '/login',
    unauthorizedRedirectTo = '/unauthorized'
  } = options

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
      router.push(unauthorizedRedirectTo)
      return
    }
  }, [
    isAuthenticated, 
    userRole, 
    isLoading, 
    isInitialized, 
    allowedRoles, 
    redirectTo, 
    unauthorizedRedirectTo, 
    router
  ])

  return {
    isAuthenticated,
    userRole,
    isLoading: !isInitialized || isLoading,
    hasAccess: isAuthenticated && (allowedRoles.length === 0 || (userRole && allowedRoles.includes(userRole)))
  }
}
