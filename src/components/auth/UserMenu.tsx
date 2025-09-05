'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, useAuthActions } from '@/stores/authStore'

/**
 * Componente de menú de usuario
 * 
 * Muestra información del usuario logueado y opciones como:
 * - Ver perfil
 * - Cerrar sesión
 * 
 * Incluye un dropdown que se cierra al hacer click fuera.
 */
export default function UserMenu() {
  const router = useRouter()
  const { userEmail, userRole, isAuthenticated } = useAuth()
  const { signOut } = useAuthActions()
  
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  /**
   * Maneja el cierre de sesión
   */
  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/login')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  // Si no está autenticado, no mostrar nada
  if (!isAuthenticated || !userEmail) {
    return null
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Botón del usuario */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md px-3 py-2"
      >
        {/* Avatar */}
        <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {userEmail.charAt(0).toUpperCase()}
          </span>
        </div>
        
        {/* Email */}
        <span className="hidden sm:block">{userEmail}</span>
        
        {/* Icono de dropdown */}
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          {/* Información del usuario */}
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900">{userEmail}</p>
            <p className="text-xs text-gray-500 capitalize">Rol: {userRole}</p>
          </div>

          {/* Opciones del menú */}
          <div className="py-1">
            <button
              onClick={() => {
                setIsOpen(false)
                // Aquí podrías navegar a una página de perfil
                console.log('Ir a perfil')
              }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Ver perfil
            </button>
            
            <button
              onClick={() => {
                setIsOpen(false)
                handleSignOut()
              }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
