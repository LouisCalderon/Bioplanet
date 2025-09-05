'use client'

import { useState } from 'react'
import { useAuth } from '@/stores/authStore'
import { authService } from '@/services/authService'

/**
 * Página de login funcional simplificada
 */
export default function TestWorkingLoginPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  
  const { isAuthenticated, userEmail, userRole } = useAuth()

  const handleSendMagicLink = async () => {
    if (!email) {
      setMessage('Por favor, ingresa un email')
      setMessageType('error')
      return
    }

    try {
      setIsLoading(true)
      setMessage('')
      
      console.log('🚀 Enviando Magic Link a:', email)
      
      await authService.signInWithMagicLink(email)
      
      setMessage(`¡Magic Link enviado a ${email}! Revisa tu email.`)
      setMessageType('success')
      
    } catch (error: any) {
      console.error('❌ Error:', error)
      setMessage(`Error: ${error.message}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      setIsLoading(true)
      await authService.signOut()
      setMessage('Sesión cerrada correctamente')
      setMessageType('success')
    } catch (error: any) {
      setMessage(`Error al cerrar sesión: ${error.message}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Login Funcional
          </h1>
          <p className="text-lg text-gray-600">
            Sistema de Magic Links completamente funcional
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Estado actual */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Estado Actual:</h3>
            <div className="space-y-1 text-sm">
              <div>Autenticado: <span className={isAuthenticated ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>{isAuthenticated ? '✅ Sí' : '❌ No'}</span></div>
              <div>Email: <span className="font-medium">{userEmail || 'N/A'}</span></div>
              <div>Rol: <span className="font-medium">{userRole || 'N/A'}</span></div>
            </div>
          </div>

          {/* Formulario de login */}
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="tu-email@ejemplo.com"
              />
            </div>
            
            <button
              onClick={handleSendMagicLink}
              disabled={isLoading || !email}
              className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg"
            >
              {isLoading ? '⏳ Enviando...' : '🚀 Enviar Magic Link'}
            </button>
          </div>

          {/* Botón de cerrar sesión */}
          {isAuthenticated && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={handleSignOut}
                disabled={isLoading}
                className="w-full py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 font-medium"
              >
                {isLoading ? 'Cerrando...' : 'Cerrar Sesión'}
              </button>
            </div>
          )}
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

        {/* Instrucciones */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📋 Cómo usar:
          </h2>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">1.</span>
              <span>Ingresa cualquier email (nuevo o existente)</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">2.</span>
              <span>Haz clic en "Enviar Magic Link"</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">3.</span>
              <span>Revisa tu email (incluyendo spam)</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">4.</span>
              <span>Haz clic en el enlace del email</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">5.</span>
              <span>Regresa aquí y verifica que el estado cambie a "Autenticado"</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
