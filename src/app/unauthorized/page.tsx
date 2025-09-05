'use client'

import Link from 'next/link'

/**
 * Página de Acceso Denegado
 * 
 * Se muestra cuando un usuario autenticado intenta acceder
 * a una ruta para la cual no tiene permisos.
 */
export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Icono de acceso denegado */}
        <div className="mx-auto h-16 w-16 text-red-500">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        {/* Título */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Acceso Denegado
          </h1>
          <p className="mt-2 text-gray-600">
            No tienes permisos para acceder a esta página.
          </p>
        </div>

        {/* Acciones */}
        <div className="space-y-4">
          <Link
            href="/"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Ir al inicio
          </Link>
          
          <Link
            href="/login"
            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Cambiar de cuenta
          </Link>
        </div>

        {/* Información adicional */}
        <div className="text-sm text-gray-500">
          <p>
            Si crees que esto es un error, contacta al administrador.
          </p>
        </div>
      </div>
    </div>
  )
}
