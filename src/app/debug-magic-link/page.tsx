'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página de diagnóstico para Magic Links
 */
export default function DebugMagicLinkPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const testMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      setError('Por favor, ingresa tu email')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      setResult(null)

      console.log('Enviando Magic Link a:', email)
      
      // Probar directamente con Supabase
      const { data, error: supabaseError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (supabaseError) {
        console.error('Error de Supabase:', supabaseError)
        setError(`Error de Supabase: ${supabaseError.message}`)
        return
      }

      console.log('Respuesta de Supabase:', data)
      setResult(data)
      
    } catch (err) {
      console.error('Error general:', err)
      setError(`Error: ${err}`)
    } finally {
      setIsLoading(false)
    }
  }

  const checkUserStatus = async () => {
    if (!email) {
      setError('Por favor, ingresa tu email primero')
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      // Verificar si el usuario existe
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      console.log('Usuario actual:', user)
      
      if (userError) {
        setError(`Error al obtener usuario: ${userError.message}`)
        return
      }

      setResult({
        type: 'user_status',
        user: user,
        message: user ? `Usuario logueado: ${user.email}` : 'No hay usuario logueado'
      })
      
    } catch (err) {
      console.error('Error:', err)
      setError(`Error: ${err}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          🔍 Diagnóstico de Magic Links
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Prueba de Magic Link
          </h2>
          
          <form onSubmit={testMagicLink} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email para probar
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
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="text-red-800 font-semibold mb-2">❌ Error</h3>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {result && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h3 className="text-green-800 font-semibold mb-2">✅ Resultado</h3>
            <pre className="text-green-700 text-sm whitespace-pre-wrap">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

        {/* Información de diagnóstico */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📋 Información de Diagnóstico
          </h2>
          
          <div className="space-y-4 text-sm">
            <div>
              <strong>URL actual:</strong> {typeof window !== 'undefined' ? window.location.href : 'N/A'}
            </div>
            
            <div>
              <strong>URL de callback configurada:</strong> {typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : 'N/A'}
            </div>
            
            <div>
              <strong>Supabase URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Configurada' : '❌ No configurada'}
            </div>
            
            <div>
              <strong>Supabase Key:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Configurada' : '❌ No configurada'}
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="font-semibold text-blue-800 mb-2">💡 Posibles causas si no llegan emails:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• El email está en la carpeta de spam</li>
              <li>• El usuario ya está confirmado (no necesita confirmación)</li>
              <li>• Configuración de SMTP en Supabase</li>
              <li>• Límites de rate limiting</li>
              <li>• Configuración de dominio en Supabase</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
