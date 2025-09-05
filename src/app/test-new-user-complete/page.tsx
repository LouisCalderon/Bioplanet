'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

/**
 * Página completa para probar Magic Link con usuario completamente nuevo
 */
export default function TestNewUserCompletePage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  const [debugInfo, setDebugInfo] = useState<any>(null)
  const [step, setStep] = useState<'input' | 'sent' | 'checking'>('input')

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
      setStep('sent')
      
      console.log('🚀 Enviando Magic Link a usuario nuevo:', email)
      
      // Verificar primero si el usuario existe
      const { data: existingUser, error: checkError } = await supabase
        .from('auth.users')
        .select('*')
        .eq('email', email)
        .single()
      
      if (existingUser) {
        setMessage(`⚠️ Este email ya está registrado. Usa un email diferente.`)
        setMessageType('error')
        setStep('input')
        setIsLoading(false)
        return
      }
      
      // Enviar Magic Link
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
        setStep('input')
        return
      }

      setMessage(`✅ ¡Magic Link enviado a ${email}!`)
      setMessageType('success')
      
    } catch (error) {
      console.error('❌ Error al enviar Magic Link:', error)
      setMessage(`❌ Error: ${error}`)
      setMessageType('error')
      setStep('input')
    } finally {
      setIsLoading(false)
    }
  }

  const checkUserCreation = async () => {
    if (!email) return
    
    try {
      setIsLoading(true)
      setStep('checking')
      
      // Verificar si se creó el usuario
      const { data: userData, error: userError } = await supabase
        .from('auth.users')
        .select('*')
        .eq('email', email)
        .single()
      
      // Verificar si se creó el perfil
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .single()
      
      const checkResult = {
        userExists: !!userData,
        userData: userData || null,
        userError: userError?.message || null,
        profileExists: !!profileData,
        profileData: profileData || null,
        profileError: profileError?.message || null,
        timestamp: new Date().toISOString()
      }
      
      setDebugInfo(prev => ({ ...prev, userCheck: checkResult }))
      
      if (userData) {
        setMessage(`✅ Usuario creado: ${userData.email_confirmed_at ? 'CONFIRMADO' : 'PENDIENTE'}`)
        setMessageType('success')
      } else {
        setMessage(`⏳ Usuario aún no creado. Espera un momento y vuelve a verificar.`)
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

  const resetTest = () => {
    setEmail('')
    setMessage('')
    setMessageType('')
    setDebugInfo(null)
    setStep('input')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🆕 Prueba Completa - Usuario Nuevo
          </h1>
          <p className="text-lg text-gray-600">
            Prueba el sistema completo con un email que nunca se haya registrado
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Panel Principal */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">✅ Usuario Nuevo</h3>
              <p className="text-sm text-green-700">
                Usa un email que nunca hayas usado antes. El sistema debería:
                <br />1. Enviar Magic Link
                <br />2. Crear usuario en auth.users
                <br />3. Crear perfil en profiles
              </p>
            </div>
            
            {step === 'input' && (
              <form onSubmit={handleSendMagicLink} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email completamente nuevo
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="ejemplo@email.com"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Usa un email que nunca hayas usado en esta aplicación
                  </p>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isLoading ? '⏳ Enviando...' : '🚀 Enviar Magic Link'}
                </button>
              </form>
            )}
            
            {step === 'sent' && (
              <div className="text-center space-y-4">
                <div className="text-6xl">📧</div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Magic Link Enviado
                </h3>
                <p className="text-gray-600">
                  Revisa tu email <strong>{email}</strong> y haz clic en el enlace.
                </p>
                
                <div className="flex space-x-3">
                  <button
                    onClick={checkUserCreation}
                    disabled={isLoading}
                    className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {isLoading ? 'Verificando...' : 'Verificar Usuario'}
                  </button>
                  
                  <button
                    onClick={resetTest}
                    className="flex-1 py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    Nueva Prueba
                  </button>
                </div>
              </div>
            )}
            
            {step === 'checking' && (
              <div className="text-center">
                <div className="text-4xl mb-4">🔍</div>
                <p className="text-gray-600">Verificando creación de usuario...</p>
              </div>
            )}
          </div>
          
          {/* Panel de Resultados */}
          <div className="space-y-6">
            {/* Mensaje Principal */}
            {message && (
              <div className={`p-4 rounded-lg border ${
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
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">🔍 Información de Debug</h3>
                <div className="text-sm bg-gray-50 p-3 rounded overflow-auto max-h-96">
                  <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
                </div>
              </div>
            )}

            {/* Instrucciones */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">📋 Instrucciones</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Usa un email completamente nuevo (ej: test123@gmail.com)</span>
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
                  <span>Vuelve aquí y haz clic en "Verificar Usuario"</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
