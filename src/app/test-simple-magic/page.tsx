'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página simple para probar Magic Link
 */
export default function TestSimpleMagicPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  const [debugInfo, setDebugInfo] = useState<any>(null)

  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      setMessage('Por favor, ingresa un email')
      setMessageType('error')
      return
    }

    try {
      setIsLoading(true)
      setMessage('')
      setDebugInfo(null)
      
      console.log('🚀 Enviando Magic Link a:', email)
      
      // Enviar Magic Link directamente
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      console.log('📧 Respuesta de Supabase:', { data, error })
      setDebugInfo({ 
        email,
        timestamp: new Date().toISOString(),
        supabaseResponse: { data, error },
        redirectUrl: `${window.location.origin}/auth/callback`
      })
      
      if (error) {
        console.error('❌ Error de Supabase:', error)
        setMessage(`❌ Error: ${error.message}`)
        setMessageType('error')
        return
      }

      setMessage(`✅ ¡Magic Link enviado a ${email}! Revisa tu email (incluyendo spam).`)
      setMessageType('success')
      
    } catch (error) {
      console.error('❌ Error al enviar Magic Link:', error)
      setMessage(`❌ Error: ${error}`)
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  const checkCurrentUser = async () => {
    try {
      setIsLoading(true)
      
      // Verificar usuario actual
      const { data: { user }, error } = await supabase.auth.getUser()
      
      const checkResult = {
        currentUser: user,
        error: error?.message || null,
        timestamp: new Date().toISOString()
      }
      
      setDebugInfo(prev => ({ ...prev, currentUserCheck: checkResult }))
      
      if (user) {
        setMessage(`✅ Usuario logueado: ${user.email}`)
        setMessageType('success')
      } else {
        setMessage(`⏳ No hay usuario logueado`)
        setMessageType('error')
      }
      
    } catch (error) {
      console.error('❌ Error al verificar usuario:', error)
      setMessage(`❌ Error: ${error}`)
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
            🚀 Prueba Simple - Magic Link
          </h1>
          <p className="text-lg text-gray-600">
            Prueba básica del sistema de Magic Links
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">✅ Instrucciones</h3>
            <p className="text-sm text-green-700">
              1. Ingresa cualquier email<br/>
              2. Haz clic en "Enviar Magic Link"<br/>
              3. Revisa tu email y haz clic en el enlace<br/>
              4. Vuelve aquí y verifica el usuario
            </p>
          </div>
          
          <form onSubmit={handleSendMagicLink} className="space-y-6">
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
                required
              />
            </div>
            
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={isLoading || !email}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isLoading ? '⏳ Enviando...' : '🚀 Enviar Magic Link'}
              </button>
              
              <button
                type="button"
                onClick={checkCurrentUser}
                disabled={isLoading}
                className="flex-1 py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {isLoading ? 'Verificando...' : 'Verificar Usuario'}
              </button>
            </div>
          </form>
        </div>

        {/* Resultados */}
        {message && (
          <div className={`mt-6 p-4 rounded-lg border ${
            messageType === 'success' 
              ? 'bg-green-50 text-green-800 border-green-200' 
              : 'bg-red-50 text-red-800 border-red-200'
          }`}>
            <h3 className="font-semibold mb-2">
              {messageType === 'success' ? '✅ Resultado' : '❌ Error'}
            </h3>
            <p className="text-sm">{message}</p>
          </div>
        )}

        {/* Información de Debug */}
        {debugInfo && (
          <div className="mt-6 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">🔍 Información de Debug</h3>
            <div className="text-sm bg-gray-50 p-4 rounded overflow-auto max-h-96">
              <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
            </div>
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📋 Si no funciona
          </h2>
          
          <div className="space-y-3 text-sm">
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">1. Revisa la consola del navegador</h3>
              <p className="text-gray-700">Presiona F12 y ve a la pestaña "Console" para ver errores</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">2. Verifica las variables de entorno</h3>
              <p className="text-gray-700">Ve a <code className="bg-gray-100 px-1 rounded">/debug</code> para verificar la configuración</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">3. Revisa tu email</h3>
              <p className="text-gray-700">Incluyendo la carpeta de spam</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
