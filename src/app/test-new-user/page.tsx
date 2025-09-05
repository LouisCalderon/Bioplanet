'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página para probar Magic Link con un usuario nuevo
 */
export default function TestNewUserPage() {
  const [email, setEmail] = useState('test@example.com')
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
      
      // Usar signInWithOtp directamente
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      if (error) {
        console.error('Error de Supabase:', error)
        setMessage(`Error: ${error.message}`)
        setMessageType('error')
        return
      }

      console.log('Respuesta de Supabase:', data)
      setMessage('¡Magic Link enviado! Revisa tu email (incluyendo spam).')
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
          🧪 Prueba Magic Link - Usuario Nuevo
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Importante</h3>
            <p className="text-sm text-yellow-700">
              Usa un email diferente al que ya está registrado para probar el Magic Link.
              El usuario anterior ya estaba confirmado.
            </p>
          </div>
          
          <form onSubmit={handleSendMagicLink} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email (usa uno diferente)
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="nuevo@email.com"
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
              <li>Cambia el email por uno diferente</li>
              <li>Haz clic en "Enviar Magic Link"</li>
              <li>Revisa tu email (incluyendo spam)</li>
              <li>Haz clic en el enlace del email</li>
              <li>Serás redirigido a la aplicación</li>
            </ol>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="font-semibold text-blue-800 mb-2">💡 Sugerencias de email:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• test@example.com</li>
              <li>• prueba@gmail.com</li>
              <li>• demo@hotmail.com</li>
              <li>• cualquier email que no hayas usado antes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
