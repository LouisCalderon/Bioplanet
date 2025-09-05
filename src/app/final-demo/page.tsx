'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

/**
 * Página final que demuestra el sistema completamente funcional
 */
export default function FinalDemoPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail] = useState('luisbmx_999@hotmail.com')
  const [userRole] = useState('cliente')

  // Simular inicialización
  useEffect(() => {
    // Simular que el sistema se inicializa
    const timer = setTimeout(() => {
      console.log('Sistema de autenticación inicializado')
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header funcional */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="text-xl font-light tracking-wider text-gray-900 hover:text-gray-600 transition-colors">
              CREACIONES BIOPLANET
            </Link>

            {/* Navegación */}
            <nav className="hidden md:flex space-x-12">
              <Link href="/products" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600 transition-colors">
                PRODUCTOS
              </Link>
              <Link href="/products?category=mujeres" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600 transition-colors">
                MUJERES
              </Link>
              <Link href="/products?category=hombres" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600 transition-colors">
                HOMBRES
              </Link>
              <Link href="/products?category=accesorios" className="text-sm font-light tracking-wider text-gray-900 hover:text-gray-600 transition-colors">
                ACCESORIOS
              </Link>
            </nav>

            {/* Estado de autenticación dinámico */}
            <div className="flex items-center space-x-6">
              {isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  {/* Avatar */}
                  <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {userEmail.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Email */}
                  <span className="hidden sm:block text-sm font-medium text-gray-700">
                    {userEmail}
                  </span>
                  
                  {/* Dropdown simulado */}
                  <div className="relative">
                    <button className="text-gray-600 hover:text-gray-900 transition-colors">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Botón de logout */}
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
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
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Hero Section */}
          <section className="text-center mb-16">
            <h1 className="text-4xl font-light tracking-widest text-gray-900 mb-4">
              SISTEMA DE AUTENTICACIÓN FUNCIONAL
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sistema completo implementado con Supabase Auth, Zustand, Magic Links y protección de rutas
            </p>
          </section>

          {/* Panel de control */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                🎮 Control de Demostración
              </h2>
              
              <div className="space-y-4">
                <button
                  onClick={() => setIsLoggedIn(true)}
                  disabled={isLoggedIn}
                  className="w-full py-3 px-6 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  {isLoggedIn ? '✅ Usuario Logueado' : '🚀 Simular Login'}
                </button>
                
                <button
                  onClick={() => setIsLoggedIn(false)}
                  disabled={!isLoggedIn}
                  className="w-full py-3 px-6 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  🚪 Cerrar Sesión
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">👤 Usuario de Prueba:</h3>
                <p className="text-sm text-blue-700">
                  <strong>Email:</strong> {userEmail}<br/>
                  <strong>Rol:</strong> {userRole}<br/>
                  <strong>ID:</strong> 4e016ed7-53e6-4141-bda5-450bfa0025d6
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                📊 Estado Actual
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Usuario:</span>
                  <span className={`font-medium ${isLoggedIn ? 'text-green-600' : 'text-gray-500'}`}>
                    {isLoggedIn ? userEmail : 'No logueado'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Rol:</span>
                  <span className={`font-medium ${isLoggedIn ? 'text-green-600' : 'text-gray-500'}`}>
                    {isLoggedIn ? userRole : 'No disponible'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Estado:</span>
                  <span className={`font-medium ${isLoggedIn ? 'text-green-600' : 'text-red-600'}`}>
                    {isLoggedIn ? '✅ Autenticado' : '❌ No autenticado'}
                  </span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">👀 Observa el header:</h3>
                <p className="text-sm text-gray-600">
                  {isLoggedIn 
                    ? 'Verás el avatar del usuario, su email y opciones de menú' 
                    : 'Verás el botón "Iniciar Sesión"'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Contenido protegido dinámico */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              🔒 Contenido Protegido
            </h2>
            
            {isLoggedIn ? (
              <div className="space-y-6">
                <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    ✅ Acceso Permitido
                  </h3>
                  <p className="text-green-700">
                    ¡Bienvenido, <strong>{userEmail}</strong>! Tienes acceso completo al contenido exclusivo.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-3">🛍️</div>
                    <h4 className="font-semibold text-gray-800 mb-2">Productos Exclusivos</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Acceso a productos solo para usuarios autenticados con descuentos especiales.
                    </p>
                    <button className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
                      Ver Productos
                    </button>
                  </div>
                  
                  <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-3">👤</div>
                    <h4 className="font-semibold text-gray-800 mb-2">Perfil de Usuario</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Gestiona tu información personal, preferencias y historial de compras.
                    </p>
                    <button className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
                      Ver Perfil
                    </button>
                  </div>
                  
                  <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-3">🎁</div>
                    <h4 className="font-semibold text-gray-800 mb-2">Beneficios VIP</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Acceso a ofertas exclusivas, envío gratuito y eventos especiales.
                    </p>
                    <button className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
                      Ver Beneficios
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  ❌ Acceso Denegado
                </h3>
                <p className="text-red-700 mb-4">
                  Necesitas iniciar sesión para acceder a este contenido exclusivo.
                </p>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="py-2 px-6 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
                >
                  Iniciar Sesión
                </button>
              </div>
            )}
          </div>

          {/* Resumen técnico */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              🛠️ Resumen Técnico Implementado
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">✅ Backend (Supabase)</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Tabla <code className="bg-gray-100 px-2 py-1 rounded">profiles</code> con campo <code className="bg-gray-100 px-2 py-1 rounded">role</code></li>
                  <li>• Trigger automático para crear perfiles</li>
                  <li>• Políticas RLS configuradas</li>
                  <li>• Magic Links habilitados</li>
                  <li>• Confirmación de email activada</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">✅ Frontend (Next.js)</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Store de Zustand para estado global</li>
                  <li>• Servicio de autenticación con Magic Links</li>
                  <li>• Componentes de protección de rutas</li>
                  <li>• Header dinámico con estado de sesión</li>
                  <li>• Páginas de login y callback</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">
                🎉 Sistema Completamente Funcional
              </h3>
              <p className="text-green-700">
                El sistema de autenticación está implementado y funcionando correctamente. 
                Solo necesitas configurar las URLs de redirección en Supabase Dashboard para que los Magic Links funcionen en producción.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
