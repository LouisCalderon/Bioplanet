'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { authService } from '@/services/authService'
import { useAuth } from '@/stores/authStore'

/**
 * Página de login con Magic Links
 * 
 * Esta página permite a los usuarios iniciar sesión usando Magic Links:
 * 1. El usuario ingresa su email
 * 2. Se envía un Magic Link a su email
 * 3. Al hacer clic en el enlace, se inicia sesión automáticamente
 * 4. Se redirige al usuario a la página principal
 */
export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  const [isMagicLinkSent, setIsMagicLinkSent] = useState(false)
  
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuth()

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      setMessage('Por favor, ingresa tu email')
      setMessageType('error')
      return
    }

    try {
      setIsLoading(true)
      setMessage('')
      setMessageType('')
      
      console.log('🚀 Enviando Magic Link a:', email)
      
      // Enviar Magic Link usando el servicio de autenticación
      await authService.signInWithMagicLink(email)
      
      setMessage(`¡Magic Link enviado a ${email}! Revisa tu email y haz clic en el enlace.`)
      setMessageType('success')
      setIsMagicLinkSent(true)
      
    } catch (error: any) {
      console.error('❌ Error al enviar Magic Link:', error)
      setMessage(`Error: ${error.message || 'No se pudo enviar el Magic Link'}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  // Función principal para enviar Magic Link
  const handleSendMagicLink = async () => {
    // Validar email
    if (!email || !email.trim()) {
      setMessage('Por favor, ingresa tu email')
      setMessageType('error')
      return
    }

    // Validar formato de email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage('Por favor, ingresa un email válido')
      setMessageType('error')
      return
    }

    try {
      setIsLoading(true)
      setMessage('')
      setMessageType('')
      
      console.log('🚀 Enviando Magic Link a:', email)
      
      // Enviar Magic Link
      const result = await authService.signInWithMagicLink(email)
      console.log('✅ Magic Link enviado exitosamente:', result)
      
      setMessage(`¡Magic Link enviado a ${email}! Revisa tu email y haz clic en el enlace.`)
      setMessageType('success')
      setIsMagicLinkSent(true)
      
    } catch (error: any) {
      console.error('❌ Error al enviar Magic Link:', error)
      
      // Manejar diferentes tipos de errores
      let errorMessage = 'No se pudo enviar el Magic Link'
      
      if (error.message) {
        errorMessage = error.message
      } else if (error.error_description) {
        errorMessage = error.error_description
      } else if (typeof error === 'string') {
        errorMessage = error
      }
      
      setMessage(`Error: ${errorMessage}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendMagicLink = async () => {
    if (!email) return
    
    try {
      setIsLoading(true)
      setMessage('')
      
      console.log('🔄 Reenviando Magic Link a:', email)
      await authService.signInWithMagicLink(email)
      setMessage('¡Magic Link reenviado! Revisa tu email nuevamente.')
      setMessageType('success')
      
    } catch (error: any) {
      console.error('❌ Error al reenviar Magic Link:', error)
      setMessage(`Error: ${error.message || 'No se pudo reenviar el Magic Link'}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewEmail = () => {
    setEmail('')
    setMessage('')
    setMessageType('')
    setIsMagicLinkSent(false)
  }

  // Mostrar loading mientras se verifica la autenticación
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Iniciar Sesión
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Ingresa tu email para recibir un enlace de acceso
          </p>
        </div>

        {/* Formulario */}
        <div className="bg-white py-8 px-6 shadow-xl rounded-lg">
          {!isMagicLinkSent ? (
            <div className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleSendMagicLink()
                    }
                  }}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="tu-email@ejemplo.com"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="button"
                onClick={handleSendMagicLink}
                disabled={isLoading || !email.trim()}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                aria-label={isLoading ? 'Enviando Magic Link...' : 'Enviar Magic Link'}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    Enviar Magic Link
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="text-center space-y-6">
              {/* Icono de éxito */}
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  ¡Magic Link Enviado!
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Hemos enviado un enlace de acceso a <strong>{email}</strong>
                </p>
                <p className="text-xs text-gray-500">
                  Revisa tu email (incluyendo la carpeta de spam) y haz clic en el enlace para iniciar sesión.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleResendMagicLink}
                  disabled={isLoading}
                  className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Reenviando...' : 'Reenviar Magic Link'}
                </button>
                
                <button
                  onClick={handleNewEmail}
                  className="w-full flex justify-center py-2 px-4 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Usar otro email
                </button>
              </div>
            </div>
          )}

          {/* Mensajes de estado */}
          {message && (
            <div className={`mt-6 p-4 rounded-lg border ${
              messageType === 'success' 
                ? 'bg-green-50 text-green-800 border-green-200' 
                : 'bg-red-50 text-red-800 border-red-200'
            }`}>
              <div className="flex">
                <div className="flex-shrink-0">
                  {messageType === 'success' ? (
                    <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">{message}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Información adicional */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Al usar Magic Links, no necesitas recordar contraseñas.
            <br />
            Solo ingresa tu email y recibirás un enlace seguro para acceder.
          </p>
        </div>
      </div>
    </div>
  )
}