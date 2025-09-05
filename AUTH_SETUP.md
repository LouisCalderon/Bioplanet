# 🔐 Configuración de Autenticación con Supabase (Magic Link)

Este documento explica cómo configurar completamente el sistema de autenticación con Magic Link implementado en tu proyecto Next.js.

## ✅ Lo que ya está implementado

### 1. **Base de datos**
- ✅ Tabla `profiles` con campo `role` (por defecto "cliente")
- ✅ Trigger automático para crear perfiles al registrarse
- ✅ Políticas RLS configuradas
- ✅ Tipos TypeScript actualizados

### 2. **Frontend**
- ✅ Store de Zustand para gestión de estado
- ✅ Servicio de autenticación con Magic Link
- ✅ Página de login (`/login`) con formulario de email
- ✅ Página de callback (`/auth/callback`)
- ✅ Componentes reutilizables (AuthButton, UserMenu, ProtectedRoute)
- ✅ Header actualizado con estado de sesión
- ✅ Hook de protección de rutas

## 🔧 Configuración requerida en Supabase

### 1. **Configurar Magic Links**

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Navega a **Authentication** → **Settings**
3. Habilita **Enable email confirmations**
4. En **URL Configuration**, agrega:
   - **Site URL**: `http://localhost:3000` (desarrollo) o tu dominio de producción
   - **Redirect URLs**: 
     - `http://localhost:3000/auth/callback` (desarrollo)
     - `https://tu-dominio.com/auth/callback` (producción)

### 2. **Configurar plantillas de email (opcional)**

1. En Supabase Dashboard → **Authentication** → **Email Templates**
2. Personaliza la plantilla de **Magic Link** si lo deseas
3. En **SMTP Settings**, configura tu proveedor de email (opcional, usa el de Supabase por defecto)

## 🚀 Cómo usar el sistema

### **Login con Magic Link**
```tsx
import { authService } from '@/services/authService'

// En un componente
const handleMagicLink = async (email: string) => {
  await authService.signInWithMagicLink(email)
  // Se enviará un email con el enlace de login
}
```

### **Proteger rutas**
```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Proteger toda una página
export default function MiPagina() {
  return (
    <ProtectedRoute allowedRoles={['cliente', 'admin']}>
      <div>Contenido protegido</div>
    </ProtectedRoute>
  )
}

// O usar el hook
import { useProtectedRoute } from '@/hooks/useProtectedRoute'

export default function MiComponente() {
  const { isAuthenticated, userRole, hasAccess } = useProtectedRoute({
    allowedRoles: ['admin']
  })
  
  if (!hasAccess) return null
  
  return <div>Contenido para admin</div>
}
```

### **Acceder al estado de autenticación**
```tsx
import { useAuth } from '@/stores/authStore'

export default function MiComponente() {
  const { 
    isAuthenticated, 
    userEmail, 
    userRole, 
    isLoading 
  } = useAuth()
  
  if (isLoading) return <div>Cargando...</div>
  if (!isAuthenticated) return <div>No logueado</div>
  
  return (
    <div>
      <p>Hola, {userEmail}!</p>
      <p>Tu rol: {userRole}</p>
    </div>
  )
}
```

## 📁 Estructura de archivos creados

```
src/
├── stores/
│   └── authStore.ts              # Store de Zustand para auth
├── services/
│   └── authService.ts            # Servicio de autenticación (actualizado)
├── components/
│   ├── AuthProvider.tsx          # Provider para inicializar auth
│   └── auth/
│       ├── AuthButton.tsx        # Botón reutilizable de auth
│       ├── UserMenu.tsx          # Menú dropdown del usuario
│       └── ProtectedRoute.tsx    # Componente para proteger rutas
├── hooks/
│   └── useProtectedRoute.ts     # Hook para protección de rutas
└── app/
    ├── login/
    │   └── page.tsx             # Página de login
    ├── auth/
    │   └── callback/
    │       └── page.tsx         # Callback de OAuth
    ├── unauthorized/
    │   └── page.tsx            # Página de acceso denegado
    └── products-protected/
        └── page.tsx            # Ejemplo de página protegida
```

## 🧪 Páginas de prueba

- **`/login`** - Página de login con Magic Link
- **`/products-protected`** - Ejemplo de página protegida (requiere login)
- **`/unauthorized`** - Página de acceso denegado

## 🔍 Flujo de autenticación

1. **Usuario no autenticado** → Ve botón "Iniciar Sesión" en header
2. **Click en "Iniciar Sesión"** → Redirige a `/login`
3. **En `/login`** → Ingresa su email y hace click en "Enviar enlace por email"
4. **Magic Link** → Recibe email con enlace → Click en enlace → Vuelve a `/auth/callback`
5. **En `/auth/callback`** → Procesa sesión → Redirige a `/`
6. **Usuario autenticado** → Ve menú de usuario en header con email y rol

## 🛡️ Seguridad implementada

- **RLS (Row Level Security)** en tabla `profiles`
- **Políticas de acceso** que solo permiten ver/modificar el propio perfil
- **Validación de roles** en rutas protegidas
- **Manejo seguro de sesiones** con Supabase Auth
- **Redirecciones automáticas** para usuarios no autenticados

## 🎯 Próximos pasos

1. **Configurar Magic Links** en Supabase Dashboard
2. **Probar el flujo completo** de autenticación
3. **Personalizar las plantillas de email** (opcional)
4. **Agregar más roles** si es necesario (admin, moderador, etc.)
5. **Implementar páginas protegidas** según tus necesidades

¡El sistema está listo para usar! 🚀
