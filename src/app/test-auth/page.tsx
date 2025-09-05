'use client'

import { useAuth } from '@/stores/authStore'

/**
 * Página de prueba para el sistema de autenticación
 */
export default function TestAuthPage() {
  const { isAuthenticated, userEmail, userRole, isLoading, isInitialized } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Prueba del Sistema de Autenticación
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Estado de Autenticación</h2>
          
          <div className="space-y-2">
            <p><strong>Inicializado:</strong> {isInitialized ? 'Sí' : 'No'}</p>
            <p><strong>Cargando:</strong> {isLoading ? 'Sí' : 'No'}</p>
            <p><strong>Autenticado:</strong> {isAuthenticated ? 'Sí' : 'No'}</p>
            <p><strong>Email:</strong> {userEmail || 'No disponible'}</p>
            <p><strong>Rol:</strong> {userRole || 'No disponible'}</p>
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-600">
              Esta página muestra el estado actual del sistema de autenticación.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
