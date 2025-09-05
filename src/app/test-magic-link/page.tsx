'use client'

import { useState } from 'react'
import { authService } from '@/services/authService'

/**
 * Página de prueba para Magic Links
 */
export default function TestMagicLinkPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      setMessage('Por favor, ingresa tu email')
      setMessageType('error')
      return
    }

    try {
      setIsLoading(true)
      setMessage('')
      
      console.log('Enviando Magic Link a:', email)
      await authService.signInWithMagicLink(email)
      
      setMessage('¡Magic Link enviado! Revisa tu email.')
      setMessageType('success')
    } catch (error) {
      console.error('Error al enviar Magic Link:', error)
      setMessage(`Error: ${error}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Prueba de Magic Link
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSendMagicLink} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="tu@email.com"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Enviando...' : 'Enviar Magic Link'}
            </button>
          </form>
          
          {message && (
            <div className={`mt-4 p-3 rounded ${
              messageType === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message}
            </div>
          )}
          
          <div className="mt-6 text-sm text-gray-600">
            <p><strong>Instrucciones:</strong></p>
            <ol className="list-decimal list-inside space-y-1 mt-2">
              <li>Ingresa tu email</li>
              <li>Haz clic en "Enviar Magic Link"</li>
              <li>Revisa tu email</li>
              <li>Haz clic en el enlace del email</li>
              <li>Serás redirigido de vuelta a la aplicación</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
