import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authService } from '@/services/authService'

// Hook para obtener el usuario actual
export function useCurrentUser() {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getCurrentUser,
    staleTime: 5 * 60 * 1000, // 5 minutos
  })
}

// Hook para iniciar sesión
export function useSignIn() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.signIn(email, password),
    onSuccess: () => {
      // Invalidar y refetch el usuario actual
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
    },
  })
}

// Hook para registrarse
export function useSignUp() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.signUp(email, password),
    onSuccess: () => {
      // Invalidar y refetch el usuario actual
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
    },
  })
}

// Hook para cerrar sesión
export function useSignOut() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: authService.signOut,
    onSuccess: () => {
      // Limpiar el usuario actual del cache
      queryClient.setQueryData(['currentUser'], null)
    },
  })
}
