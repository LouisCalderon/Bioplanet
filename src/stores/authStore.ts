import { create } from 'zustand'
import { supabase } from '@/lib/supabaseClient'
import type { User } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabaseClient'

// Tipo para el perfil del usuario
type Profile = Database['public']['Tables']['profiles']['Row']

// Estado del store de autenticación
interface AuthState {
  // Estado de autenticación
  user: User | null
  profile: Profile | null
  isLoading: boolean
  isInitialized: boolean

  // Acciones
  setUser: (user: User | null) => void
  setProfile: (profile: Profile | null) => void
  setLoading: (loading: boolean) => void
  initialize: () => Promise<void>
  loadUserProfile: (user: User) => Promise<void>
  signOut: () => Promise<void>
}

/**
 * Store de Zustand para manejar el estado de autenticación
 * 
 * Este store centraliza toda la lógica de autenticación:
 * - Estado del usuario logueado
 * - Perfil del usuario desde la tabla profiles
 * - Estado de carga
 * - Funciones para inicializar y cerrar sesión
 */
export const useAuthStore = create<AuthState>((set, get) => ({
  // Estado inicial
  user: null,
  profile: null,
  isLoading: true,
  isInitialized: false,

  // Acción para establecer el usuario
  setUser: (user) => set({ user }),

  // Acción para establecer el perfil
  setProfile: (profile) => set({ profile }),

  // Acción para establecer el estado de carga
  setLoading: (isLoading) => set({ isLoading }),

  /**
   * Inicializa el store de autenticación
   * 
   * Esta función:
   * 1. Obtiene la sesión actual de Supabase
   * 2. Si hay usuario, obtiene su perfil de la tabla profiles
   * 3. Configura el listener para cambios de autenticación
   */
  initialize: async () => {
    try {
      set({ isLoading: true })

      // Obtener la sesión actual
      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error) {
        console.error('Error al obtener sesión:', error)
        set({ user: null, profile: null, isLoading: false, isInitialized: true })
        return
      }

      if (session?.user) {
        // Si hay usuario, obtener su perfil
        await get().loadUserProfile(session.user)
      } else {
        set({ user: null, profile: null, isLoading: false, isInitialized: true })
      }

      // Configurar listener para cambios de autenticación
      supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email)
        
        if (event === 'SIGNED_IN' && session?.user) {
          await get().loadUserProfile(session.user)
        } else if (event === 'SIGNED_OUT') {
          set({ user: null, profile: null, isLoading: false })
        }
      })

      set({ isInitialized: true })
    } catch (error) {
      console.error('Error al inicializar auth store:', error)
      set({ user: null, profile: null, isLoading: false, isInitialized: true })
    }
  },

  /**
   * Carga el perfil del usuario desde la tabla profiles
   * 
   * @param user - Usuario de Supabase Auth
   */
  loadUserProfile: async (user: User) => {
    try {
      set({ user, isLoading: true })

      // Obtener el perfil del usuario desde la tabla profiles
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error('Error al cargar perfil:', error)
        // Si no existe el perfil, crearlo automáticamente
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            email: user.email!,
            role: 'cliente'
          })
          .select()
          .single()

        if (createError) {
          console.error('Error al crear perfil:', createError)
          set({ profile: null, isLoading: false })
          return
        }

        set({ profile: newProfile, isLoading: false })
        return
      }

      set({ profile, isLoading: false })
    } catch (error) {
      console.error('Error al cargar perfil del usuario:', error)
      set({ profile: null, isLoading: false })
    }
  },

  /**
   * Cierra la sesión del usuario
   */
  signOut: async () => {
    try {
      set({ isLoading: true })
      
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        console.error('Error al cerrar sesión:', error)
        set({ isLoading: false })
        return
      }

      set({ user: null, profile: null, isLoading: false })
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
      set({ isLoading: false })
    }
  }
}))

// Selectores útiles para usar en componentes
export const useAuth = () => {
  const store = useAuthStore()
  return {
    user: store.user,
    profile: store.profile,
    isLoading: store.isLoading,
    isInitialized: store.isInitialized,
    isAuthenticated: !!store.user,
    userRole: store.profile?.role || null,
    userEmail: store.profile?.email || store.user?.email || null
  }
}

export const useAuthActions = () => {
  const store = useAuthStore()
  return {
    initialize: store.initialize,
    signOut: store.signOut,
    setLoading: store.setLoading
  }
}
