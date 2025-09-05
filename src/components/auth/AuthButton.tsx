'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authService } from '@/services/authService'
import { useAuthActions } from '@/stores/authStore'

interface AuthButtonProps {
  /**
   * Email para Magic Link
   */
  email: string
  
  /**
   * Texto personalizado para el botón
   */
  children: React.ReactNode
  
  /**
   * Clases CSS adicionales
   */
  className?: string
  
  /**
   * URL a la que redirigir después del login exitoso
   */
  redirectTo?: string
  
  /**
   * Función a ejecutar después del login exitoso
   */
  onSuccess?: () => void
  
  /**
   * Función a ejecutar en caso de error
   */
  onError?: (error: Error) => void
}

/**
 * Componente de botón de autenticación con Magic Link
 * 
 * Maneja el envío de Magic Links por email.
 * Incluye estados de carga y manejo de errores.
 */
export default function AuthButton({
  email,
  children,
  className = '',
  redirectTo,
  onSuccess,
  onError
}: AuthButtonProps) {
  const router = useRouter()
  const { initialize } = useAuthActions()
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Maneja el envío de Magic Link
   */
  const handleClick = async () => {
    if (!email) {
      const error = new Error('Email es requerido para Magic Link')
      onError?.(error)
      return
    }

    try {
      setIsLoading(true)

      await authService.signInWithMagicLink(email, redirectTo)
      onSuccess?.()
    } catch (error) {
      console.error('Error en autenticación con Magic Link:', error)
      onError?.(error as Error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`
        relative flex items-center justify-center px-4 py-2 
        border border-transparent text-sm font-medium rounded-md 
        focus:outline-none focus:ring-2 focus:ring-offset-2 
        disabled:opacity-50 disabled:cursor-not-allowed 
        transition-colors duration-200
        ${className}
      `}
    >
      {isLoading ? (
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
          Procesando...
        </div>
      ) : (
        children
      )}
    </button>
  )
}
