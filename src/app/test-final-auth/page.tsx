'use client'

import { useState } from 'react'
import { useAuth } from '@/stores/authStore'
import { authService } from '@/services/authService'

/**
 * Página de prueba final del sistema de autenticación
 * 
 * Esta página permite probar todo el flujo de autenticación:
 * 1. Enviar Magic Link
 * 2. Verificar estado de autenticación
 * 3. Ver información del usuario y perfil
 * 4. Cerrar sesión
 */
export default function TestFinalAuthPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')
  
  const { 
    user, 
    profile, 
    isLoading: authLoading, 
    isInitialized, 
    isAuthenticated, 
    userRole, 
    userEmail 
  } = useAuth()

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
      
      await authService.signInWithMagicLink(email)
      setMessage(`¡Magic Link enviado a ${email}! Revisa tu email.`)
      setMessageType('success')
      
    } catch (error: any) {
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
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🧪 Prueba Final - Sistema de Autenticación
          </h1>
          <p className="text-lg text-gray-600">
            Prueba completa del sistema de Magic Links con Zustand
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Panel de Pruebas */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              🚀 Enviar Magic Link
            </h2>
            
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="tu-email@ejemplo.com"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isLoading || !email}
                className="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Enviando...' : 'Enviar Magic Link'}
              </button>
            </form>

            {/* Botón de cerrar sesión */}
            {isAuthenticated && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSignOut}
                  disabled={isLoading}
                  className="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {isLoading ? 'Cerrando...' : 'Cerrar Sesión'}
                </button>
              </div>
            )}
          </div>

          {/* Panel de Estado */}
          <div className="space-y-6">
            {/* Estado de Autenticación */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                📊 Estado del Sistema
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Inicializado:</span>
                  <span className={`font-medium ${isInitialized ? 'text-green-600' : 'text-red-600'}`}>
                    {isInitialized ? '✅ Sí' : '❌ No'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Cargando:</span>
                  <span className={`font-medium ${authLoading ? 'text-yellow-600' : 'text-green-600'}`}>
                    {authLoading ? '⏳ Sí' : '✅ No'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Autenticado:</span>
                  <span className={`font-medium ${isAuthenticated ? 'text-green-600' : 'text-red-600'}`}>
                    {isAuthenticated ? '✅ Sí' : '❌ No'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium text-gray-800">
                    {userEmail || 'N/A'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Rol:</span>
                  <span className="font-medium text-gray-800">
                    {userRole || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Información del Usuario */}
            {isAuthenticated && user && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  👤 Información del Usuario
                </h2>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">ID:</span>
                    <p className="font-mono text-xs bg-gray-100 p-2 rounded mt-1">
                      {user.id}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <p className="font-medium">{user.email}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">Creado:</span>
                    <p className="font-medium">
                      {new Date(user.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Información del Perfil */}
            {isAuthenticated && profile && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  📋 Información del Perfil
                </h2>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Rol:</span>
                    <p className="font-medium">{profile.role}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">Nombre:</span>
                    <p className="font-medium">{profile.full_name || 'No especificado'}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">Teléfono:</span>
                    <p className="font-medium">{profile.phone || 'No especificado'}</p>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">Creado:</span>
                    <p className="font-medium">
                      {profile.created_at ? new Date(profile.created_at).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mensajes */}
        {message && (
          <div className={`mt-8 p-4 rounded-lg border ${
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
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            📋 Instrucciones de Prueba
          </h2>
          
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">1. Prueba con usuario nuevo:</h3>
              <p className="text-gray-700">
                Usa un email que nunca hayas usado antes. El sistema debería crear automáticamente el usuario y perfil.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">2. Prueba con usuario existente:</h3>
              <p className="text-gray-700">
                Usa un email que ya esté registrado. Deberías poder iniciar sesión normalmente.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">3. Verifica el estado:</h3>
              <p className="text-gray-700">
                Después de hacer clic en el Magic Link, regresa aquí y verifica que el estado cambie a "Autenticado".
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">4. Prueba cerrar sesión:</h3>
              <p className="text-gray-700">
                Usa el botón "Cerrar Sesión" y verifica que el estado vuelva a "No autenticado".
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
