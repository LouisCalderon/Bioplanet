'use client'

import { useState } from 'react'
import { authService } from '@/services/authService'

/**
 * Página de prueba para verificar que el login funciona correctamente
 */
export default function TestLoginFixedPage() {
  const [email, setEmail] = useState('dovow63455@mirarmax.com')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const handleSendMagicLink = async () => {
    if (!email || !email.trim()) {
      setMessage('Por favor, ingresa tu email')
      setMessageType('error')
      return
    }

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
      
      const result = await authService.signInWithMagicLink(email)
      console.log('✅ Magic Link enviado exitosamente:', result)
      
      setMessage(`¡Magic Link enviado a ${email}! Revisa tu email.`)
      setMessageType('success')
      
    } catch (error: any) {
      console.error('❌ Error al enviar Magic Link:', error)
      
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            ✅ Login Corregido
          </h1>
          <p className="text-gray-600">
            Prueba del sistema de Magic Links mejorado
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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
        </div>

        {/* Mensajes */}
        {message && (
          <div className={`mt-6 p-4 rounded-lg border ${
            messageType === 'success' 
              ? 'bg-green-50 text-green-800 border-green-200' 
              : 'bg-red-50 text-red-800 border-red-200'
          }`}>
            <h3 className="font-semibold mb-2">
              {messageType === 'success' ? '✅ Éxito' : '❌ Error'}
            </h3>
            <p className="text-sm">{message}</p>
          </div>
        )}

        {/* Información */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            🔧 Mejoras implementadas:
          </h2>
          
          <div className="space-y-2 text-sm text-gray-700">
            <div>✅ Eliminado formulario problemático</div>
            <div>✅ Validación de email mejorada</div>
            <div>✅ Manejo de errores robusto</div>
            <div>✅ Soporte para Enter en el input</div>
            <div>✅ Mejor accesibilidad</div>
            <div>✅ Iconos visuales mejorados</div>
            <div>✅ Transiciones suaves</div>
          </div>
        </div>
      </div>
    </div>
  )
}
