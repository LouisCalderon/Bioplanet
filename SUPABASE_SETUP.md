# 🚀 Configuración de Supabase - Guía Completa

## ✅ Pasos Completados

### 1. Instalación de Dependencias
- ✅ `@supabase/supabase-js` - Cliente de Supabase
- ✅ `@tanstack/react-query` - Manejo de estado y cache

### 2. Configuración del Proyecto
- ✅ Cliente de Supabase en `src/lib/supabaseClient.ts`
- ✅ Cliente de TanStack Query en `src/lib/queryClient.ts`
- ✅ QueryProvider configurado en `src/components/QueryProvider.tsx`
- ✅ Layout principal con QueryProvider

### 3. Servicios y Hooks
- ✅ Servicio de autenticación en `src/services/authService.ts`
- ✅ Hooks personalizados en `src/hooks/useAuth.ts`
- ✅ Componente de ejemplo en `src/components/AuthExample.tsx`

## 🔧 Pasos Pendientes (Tú debes completarlos)

### 1. Crear Proyecto en Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Regístrate con tu email o GitHub
3. Crea un nuevo proyecto:
   - Nombre: `bioplanet-web` (o el que prefieras)
   - Contraseña de BD: Elige una contraseña segura
   - Región: Selecciona la más cercana a ti
4. Espera a que se complete la creación (2-3 minutos)

### 2. Obtener Credenciales
1. En tu dashboard de Supabase, ve a **Settings** → **API**
2. Copia la **URL** del proyecto
3. Copia la **anon key** (clave pública)

### 3. Configurar Variables de Entorno
Crea un archivo `.env.local` en la raíz de tu proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

### 4. Probar la Configuración
1. Reinicia tu servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Importa y usa el componente de ejemplo en cualquier página:
   ```tsx
   import { AuthExample } from '@/components/AuthExample'
   
   export default function Page() {
     return (
       <div className="container mx-auto p-4">
         <h1>Prueba de Supabase</h1>
         <AuthExample />
       </div>
     )
   }
   ```

## 📚 Cómo Usar Supabase

### Autenticación
```tsx
import { useCurrentUser, useSignIn, useSignUp } from '@/hooks/useAuth'

// Obtener usuario actual
const { data: user, isLoading } = useCurrentUser()

// Iniciar sesión
const signIn = useSignIn()
signIn.mutate({ email: 'user@example.com', password: 'password' })

// Registrarse
const signUp = useSignUp()
signUp.mutate({ email: 'user@example.com', password: 'password' })
```

### Consultas a la Base de Datos
```tsx
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

// Ejemplo de consulta
const { data, isLoading, error } = useQuery({
  queryKey: ['products'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
    if (error) throw error
    return data
  }
})
```

### Mutaciones (INSERT, UPDATE, DELETE)
```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query'

const queryClient = useQueryClient()

const createProduct = useMutation({
  mutationFn: async (newProduct) => {
    const { data, error } = await supabase
      .from('products')
      .insert(newProduct)
      .select()
    if (error) throw error
    return data
  },
  onSuccess: () => {
    // Refetch la lista de productos
    queryClient.invalidateQueries({ queryKey: ['products'] })
  }
})
```

## 🔒 Seguridad

### Variables de Entorno
- ✅ Nunca commits credenciales en el código
- ✅ Usa `.env.local` para variables locales
- ✅ Usa variables de entorno en producción

### Autenticación
- ✅ Supabase maneja JWT automáticamente
- ✅ Las sesiones se renuevan automáticamente
- ✅ Usa RLS (Row Level Security) para proteger datos

## 📖 Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Guía de TanStack Query](https://tanstack.com/query/latest)
- [Next.js App Router](https://nextjs.org/docs/app)

## 🎯 Próximos Pasos

### 1. Crear la Tabla de Productos
1. Ve a tu [dashboard de Supabase](https://supabase.com/dashboard/project/rbxwbnbeyitvlxuabvyt/editor)
2. Ve a **SQL Editor** en el menú lateral
3. Copia y pega el contenido del archivo `supabase-setup.sql`
4. Ejecuta el script para crear la tabla y datos de ejemplo

### 2. Probar la Configuración
1. Ve a `http://localhost:3000/test-supabase` en tu navegador
2. Prueba la autenticación (registro/inicio de sesión)
3. Prueba la gestión de productos (crear/eliminar)

### 3. Configuraciones Adicionales
- **Generar tipos TypeScript**: Ve a **Settings** → **API** → **Generate types**
- **Configurar Storage**: Para manejar imágenes de productos
- **Configurar Email**: Para confirmaciones de registro

### 4. Implementar en tu App
- Usa los hooks `useAuth` para autenticación
- Usa los hooks `useProducts` para gestión de productos
- Crea nuevos servicios según tus necesidades

## 📁 Archivos Creados

- `src/lib/supabaseClient.ts` - Cliente de Supabase
- `src/lib/queryClient.ts` - Cliente de TanStack Query
- `src/services/authService.ts` - Servicios de autenticación
- `src/services/productService.ts` - Servicios de productos
- `src/hooks/useAuth.ts` - Hooks de autenticación
- `src/hooks/useProducts.ts` - Hooks de productos
- `src/components/AuthExample.tsx` - Componente de ejemplo de auth
- `src/components/ProductExample.tsx` - Componente de ejemplo de productos
- `src/app/test-supabase/page.tsx` - Página de prueba
- `supabase-setup.sql` - Script SQL para configurar la BD

¡Tu proyecto está completamente configurado y listo para usar Supabase! 🎉
