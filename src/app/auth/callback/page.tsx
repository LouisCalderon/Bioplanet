'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { useAuthActions } from '@/stores/authStore'

/**
 * Página de Callback de Autenticación
 * 
 * Esta página maneja las redirecciones después de:
 * - Login con Google OAuth
 * - Click en Magic Link del email
 * 
 * Procesa la sesión y redirige al usuario a la página principal.
 */
export default function AuthCallbackPage() {
  const router = useRouter()
  const { initialize } = useAuthActions()

  useEffect(() => {
    /**
     * Maneja el callback de autenticación
     * 
     * Esta función:
     * 1. Obtiene la sesión de la URL (fragmentos de autenticación)
     * 2. Si hay una sesión válida, inicializa el store de auth
     * 3. Redirige al usuario a la página principal
     */
    const handleAuthCallback = async () => {
      try {
        console.log('🔄 Procesando callback de autenticación...')
        
        // Obtener la sesión de la URL (especialmente importante para Magic Links)
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('❌ Error al procesar callback de autenticación:', error)
          router.push('/login?error=auth_error')
          return
        }

        console.log('📧 Sesión obtenida:', data.session?.user?.email)

        if (data.session?.user) {
          // Si hay una sesión válida, inicializar el store
          console.log('✅ Usuario autenticado, inicializando store...')
          await initialize()
          
          // Redirigir a la página principal
          console.log('🚀 Redirigiendo a página principal...')
          router.push('/')
        } else {
          // Si no hay sesión, redirigir al login
          console.log('❌ No hay sesión válida, redirigiendo al login')
          router.push('/login')
        }
      } catch (error) {
        console.error('❌ Error inesperado en callback de autenticación:', error)
        router.push('/login?error=unexpected_error')
      }
    }

    // Ejecutar el callback
    handleAuthCallback()
  }, [router, initialize])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        {/* Spinner de carga */}
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        
        {/* Mensaje de carga */}
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Procesando autenticación...
        </h2>
        <p className="text-gray-600">
          Por favor espera mientras completamos tu inicio de sesión.
        </p>
      </div>
    </div>
  )
}
