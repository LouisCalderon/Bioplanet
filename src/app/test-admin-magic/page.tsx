'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página para probar Magic Link con el usuario admin
 */
export default function TestAdminMagicPage() {
  const [email, setEmail] = useState('admin@bioplanet.com')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  const [debugInfo, setDebugInfo] = useState<any>(null)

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
      setDebugInfo(null)
      
      console.log('Enviando Magic Link a:', email)
      
      // Usar signInWithOtp directamente
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      console.log('Respuesta completa:', { data, error })
      setDebugInfo({ data, error })
      
      if (error) {
        console.error('Error de Supabase:', error)
        setMessage(`Error: ${error.message}`)
        setMessageType('error')
        return
      }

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

  const checkUserStatus = async () => {
    try {
      setIsLoading(true)
      
      // Verificar el estado del usuario en la base de datos
      const { data, error } = await supabase
        .from('auth.users')
        .select('*')
        .eq('email', email)
        .single()
      
      if (error) {
        console.error('Error al consultar usuario:', error)
        setMessage(`Error al consultar usuario: ${error.message}`)
        setMessageType('error')
        return
      }
      
      setDebugInfo({ userStatus: data })
      setMessage('Estado del usuario obtenido')
      setMessageType('success')
      
    } catch (error) {
      console.error('Error:', error)
      setMessage(`Error: ${error}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          🔧 Prueba Magic Link - Usuario Admin
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="font-semibold text-blue-800 mb-2">ℹ️ Información</h3>
            <p className="text-sm text-blue-700">
              Probando con el usuario admin que NO está confirmado. 
              Este usuario debería recibir Magic Links sin problemas.
            </p>
          </div>
          
          <form onSubmit={handleSendMagicLink} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email del usuario admin
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="admin@bioplanet.com"
                required
              />
            </div>
            
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Enviando...' : 'Enviar Magic Link'}
              </button>
              
              <button
                type="button"
                onClick={checkUserStatus}
                disabled={isLoading}
                className="flex-1 py-2 px-4 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Verificar Usuario
              </button>
            </div>
          </form>
        </div>

        {/* Resultados */}
        {message && (
          <div className={`mb-6 p-4 rounded ${
            messageType === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            <h3 className="font-semibold mb-2">
              {messageType === 'success' ? '✅ Éxito' : '❌ Error'}
            </h3>
            <p className="text-sm">{message}</p>
          </div>
        )}

        {/* Información de debug */}
        {debugInfo && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">🔍 Información de Debug</h3>
            <pre className="text-sm bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </div>
        )}

        {/* Información adicional */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📋 Posibles causas si no llegan emails
          </h2>
          
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">1. Configuración de SMTP</h3>
              <p className="text-gray-700">
                Supabase usa un servicio de email por defecto, pero puede tener límites.
                Ve a <strong>Authentication → Settings → SMTP Settings</strong> en tu dashboard.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">2. Límites de Rate Limiting</h3>
              <p className="text-gray-700">
                Supabase tiene límites en el envío de emails. Espera unos minutos entre intentos.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">3. Carpeta de Spam</h3>
              <p className="text-gray-700">
                Los emails de Supabase pueden ir a la carpeta de spam. Revisa todas las carpetas.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">4. Configuración de Dominio</h3>
              <p className="text-gray-700">
                Si usas un dominio personalizado, verifica la configuración DNS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
