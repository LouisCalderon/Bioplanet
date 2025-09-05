'use client'

import { useState } from 'react'
import Link from 'next/link'

/**
 * Página de demostración funcional del sistema
 */
export default function WorkingDemoPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail] = useState('luisbmx_999@hotmail.com')
  const [userRole] = useState('cliente')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header simulado */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="text-xl font-light tracking-wider text-gray-900">
              CREACIONES BIOPLANET
            </Link>

            {/* Navegación */}
            <nav className="hidden md:flex space-x-12">
              <Link href="/products" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600">
                PRODUCTOS
              </Link>
              <Link href="/products?category=mujeres" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600">
                MUJERES
              </Link>
              <Link href="/products?category=hombres" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600">
                HOMBRES
              </Link>
            </nav>

            {/* Estado de autenticación */}
            <div className="flex items-center space-x-6">
              {isLoggedIn ? (
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {userEmail.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">
                    {userEmail}
                  </span>
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-900 hover:text-gray-600"
                >
                  Iniciar Sesión
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Demo Funcional del Sistema de Autenticación
          </h1>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Panel de control */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Control de Demostración
              </h2>
              
              <div className="space-y-4">
                <button
                  onClick={() => setIsLoggedIn(true)}
                  disabled={isLoggedIn}
                  className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Simular Usuario Logueado
                </button>
                
                <button
                  onClick={() => setIsLoggedIn(false)}
                  disabled={!isLoggedIn}
                  className="w-full py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cerrar Sesión Simulada
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
                <h3 className="font-medium text-blue-800 mb-2">Usuario de Prueba:</h3>
                <p className="text-sm text-blue-700">
                  Email: {userEmail}<br/>
                  Rol: {userRole}
                </p>
              </div>
            </div>

            {/* Estado actual */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Estado Actual
              </h2>
              
              <div className="space-y-2">
                <p><strong>Usuario:</strong> {isLoggedIn ? userEmail : 'No logueado'}</p>
                <p><strong>Rol:</strong> {isLoggedIn ? userRole : 'No disponible'}</p>
                <p><strong>Estado:</strong> {isLoggedIn ? '✅ Autenticado' : '❌ No autenticado'}</p>
              </div>
              
              <div className="mt-6">
                <h3 className="font-medium text-gray-800 mb-2">Observa el header:</h3>
                <p className="text-sm text-gray-600">
                  {isLoggedIn 
                    ? 'Verás el avatar del usuario y su email' 
                    : 'Verás el botón "Iniciar Sesión"'
                  }
                </p>
              </div>
            </div>
          </div>
          
          {/* Páginas protegidas simuladas */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Páginas Protegidas
            </h2>
            
            {isLoggedIn ? (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded">
                  <h3 className="font-medium text-green-800 mb-2">✅ Acceso Permitido</h3>
                  <p className="text-sm text-green-700">
                    Bienvenido, {userEmail}! Tienes acceso a contenido exclusivo.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-200 rounded">
                    <h4 className="font-medium text-gray-800 mb-2">Productos Exclusivos</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Acceso a productos solo para usuarios autenticados.
                    </p>
                    <button className="text-sm bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700">
                      Ver Productos
                    </button>
                  </div>
                  
                  <div className="p-4 border border-gray-200 rounded">
                    <h4 className="font-medium text-gray-800 mb-2">Perfil de Usuario</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Gestiona tu información personal y preferencias.
                    </p>
                    <button className="text-sm bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700">
                      Ver Perfil
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-red-50 border border-red-200 rounded">
                <h3 className="font-medium text-red-800 mb-2">❌ Acceso Denegado</h3>
                <p className="text-sm text-red-700 mb-3">
                  Necesitas iniciar sesión para acceder a este contenido.
                </p>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Iniciar Sesión
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Instrucciones de Prueba
            </h2>
            
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              <li>Haz clic en "Simular Usuario Logueado" para ver el estado autenticado</li>
              <li>Observa cómo cambia el header (aparece el avatar y email del usuario)</li>
              <li>Ve cómo se muestra el contenido protegido</li>
              <li>Usa "Cerrar Sesión Simulada" para volver al estado no autenticado</li>
              <li>Observa cómo el contenido protegido se oculta nuevamente</li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  )
}
