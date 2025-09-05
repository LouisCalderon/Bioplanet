'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página de prueba para verificar la conexión con Supabase
 */
export default function TestSupabasePage() {
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'success' | 'error'>('testing')
  const [error, setError] = useState<string | null>(null)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const testConnection = async () => {
      try {
        // Probar la conexión obteniendo la sesión
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          setError(`Error de Supabase: ${error.message}`)
          setConnectionStatus('error')
          return
        }

        setSession(data.session)
        setConnectionStatus('success')
      } catch (err) {
        setError(`Error de conexión: ${err}`)
        setConnectionStatus('error')
      }
    }

    testConnection()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Prueba de Conexión con Supabase
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Estado de Conexión</h2>
          
          <div className="space-y-2">
            <p><strong>Estado:</strong> {
              connectionStatus === 'testing' ? '🔄 Probando...' :
              connectionStatus === 'success' ? '✅ Conectado' :
              '❌ Error'
            }</p>
            
            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
            
            {session && (
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-green-800 text-sm">
                  Sesión obtenida correctamente. Usuario: {session.user?.email || 'No autenticado'}
                </p>
              </div>
            )}
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-600">
              Esta página prueba la conexión básica con Supabase Auth.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}