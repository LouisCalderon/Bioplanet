import { supabase } from '@/lib/supabaseClient'
import type { User } from '@supabase/supabase-js'

export interface AuthUser {
  id: string
  email: string
  created_at: string
}

/**
 * Servicio de autenticación con Supabase
 * 
 * Este servicio maneja las operaciones de autenticación con Magic Link:
 * - Login con Magic Link (email sin contraseña)
 * - Cerrar sesión
 * - Obtener usuario actual
 * - Manejo de sesiones
 */
export const authService = {
  /**
   * Obtiene el usuario actual autenticado
   * @returns Usuario actual o null si no está autenticado
   */
  async getCurrentUser(): Promise<User | null> {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) {
      console.error('Error al obtener usuario actual:', error)
      throw error
    }
    return user
  },


  /**
   * Envía un Magic Link al email especificado
   * 
   * El usuario recibirá un email con un enlace que le permitirá
   * iniciar sesión sin necesidad de contraseña.
   * 
   * @param email - Email del usuario
   * @param redirectTo - URL a la que redirigir después del login (opcional)
   */
  async signInWithMagicLink(email: string, redirectTo?: string) {
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectTo || `${window.location.origin}/auth/callback`
      }
    })
    
    if (error) {
      console.error('Error al enviar Magic Link:', error)
      throw error
    }
    
    return data
  },


  /**
   * Cierra la sesión del usuario actual
   */
  async signOut() {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      console.error('Error al cerrar sesión:', error)
      throw error
    }
  },

  /**
   * Escucha cambios en el estado de autenticación
   * 
   * Útil para detectar cuando un usuario inicia o cierra sesión
   * 
   * @param callback - Función a ejecutar cuando cambie el estado
   * @returns Función para desuscribirse del listener
   */
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback)
  },

  /**
   * Obtiene la sesión actual
   * 
   * @returns Sesión actual o null si no hay sesión activa
   */
  async getSession() {
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error) {
      console.error('Error al obtener sesión:', error)
      throw error
    }
    
    return session
  }
}
