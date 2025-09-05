'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useAuthStore } from '@/stores/authStore'

/**
 * Página de demostración del sistema de autenticación
 */
export default function DemoPage() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [demoUser, setDemoUser] = useState<any>(null)
  const { setUser, setProfile, setLoading } = useAuthStore()

  // Simular usuario logueado
  const simulateLogin = async () => {
    setIsSimulating(true)
    setLoading(true)

    try {
      // Crear un usuario simulado
      const simulatedUser = {
        id: '4e016ed7-53e6-4141-bda5-450bfa0025d6',
        email: 'luisbmx_999@hotmail.com',
        created_at: new Date().toISOString(),
        aud: 'authenticated',
        role: 'authenticated'
      }

      const simulatedProfile = {
        id: '4e016ed7-53e6-4141-bda5-450bfa0025d6',
        email: 'luisbmx_999@hotmail.com',
        role: 'cliente',
        full_name: null,
        avatar_url: null,
        phone: null,
        address: {},
        preferences: {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      // Establecer el usuario en el store
      setUser(simulatedUser)
      setProfile(simulatedProfile)
      setDemoUser(simulatedUser)
      
      setLoading(false)
    } catch (error) {
      console.error('Error simulando login:', error)
      setLoading(false)
    } finally {
      setIsSimulating(false)
    }
  }

  // Cerrar sesión simulada
  const simulateLogout = () => {
    setUser(null)
    setProfile(null)
    setDemoUser(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Demo del Sistema de Autenticación
        </h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Panel de control */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Control de Demostración
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={simulateLogin}
                disabled={isSimulating || demoUser}
                className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSimulating ? 'Simulando...' : 'Simular Usuario Logueado'}
              </button>
              
              <button
                onClick={simulateLogout}
                disabled={!demoUser}
                className="w-full py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cerrar Sesión Simulada
              </button>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
              <h3 className="font-medium text-blue-800 mb-2">Usuario de Prueba:</h3>
              <p className="text-sm text-blue-700">
                Email: luisbmx_999@hotmail.com<br/>
                Rol: cliente<br/>
                ID: 4e016ed7-53e6-4141-bda5-450bfa0025d6
              </p>
            </div>
          </div>

          {/* Estado actual */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Estado Actual
            </h2>
            
            <div className="space-y-2">
              <p><strong>Usuario:</strong> {demoUser ? demoUser.email : 'No logueado'}</p>
              <p><strong>Rol:</strong> {demoUser ? 'cliente' : 'No disponible'}</p>
              <p><strong>Estado:</strong> {demoUser ? '✅ Autenticado' : '❌ No autenticado'}</p>
            </div>
            
            <div className="mt-6">
              <h3 className="font-medium text-gray-800 mb-2">Páginas para probar:</h3>
              <ul className="space-y-1 text-sm">
                <li>• <a href="/" className="text-blue-600 hover:underline">Página Principal</a> (ver header)</li>
                <li>• <a href="/products-protected" className="text-blue-600 hover:underline">Productos Protegidos</a></li>
                <li>• <a href="/test-auth" className="text-blue-600 hover:underline">Estado de Auth</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Instrucciones de Prueba
          </h2>
          
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>Haz clic en "Simular Usuario Logueado" para simular que estás autenticado</li>
            <li>Ve a la página principal para ver el menú de usuario en el header</li>
            <li>Prueba la página de productos protegidos</li>
            <li>Verifica que el estado de autenticación se muestre correctamente</li>
            <li>Usa "Cerrar Sesión Simulada" para volver al estado no autenticado</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
