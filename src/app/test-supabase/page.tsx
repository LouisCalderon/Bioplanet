import { AuthExample } from '@/components/AuthExample'
import { ProductExample } from '@/components/ProductExample'

export default function TestSupabasePage() {
  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          🧪 Prueba de Supabase
        </h1>
        <p className="text-gray-600 mb-6">
          Esta página te permite probar la autenticación y gestión de productos de Supabase. 
          Puedes registrarte, iniciar sesión, cerrar sesión y gestionar productos.
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">🔐 Autenticación</h2>
          <AuthExample />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">📦 Gestión de Productos</h2>
          <ProductExample />
        </div>
      </div>
      
      <div className="mt-8 bg-blue-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">📋 Instrucciones de Prueba</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">🔐 Autenticación:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Regístrate con un email y contraseña</li>
              <li>Verifica que aparezca tu información de usuario</li>
              <li>Prueba cerrar sesión</li>
              <li>Inicia sesión nuevamente</li>
            </ol>
          </div>
          
          <div>
            <h3 className="font-medium mb-2">📦 Productos:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Haz clic en &quot;Agregar Producto&quot;</li>
              <li>Completa el formulario con datos de prueba</li>
              <li>Verifica que el producto aparezca en la lista</li>
              <li>Prueba eliminar un producto</li>
            </ol>
          </div>
        </div>
        
        <div className="mt-6 bg-green-50 p-4 rounded-lg">
          <h3 className="font-medium mb-2">✅ Configuración Completada:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Cliente de Supabase configurado</li>
            <li>TanStack Query funcionando</li>
            <li>Hooks de autenticación y productos listos</li>
            <li>Variables de entorno configuradas</li>
            <li>Servicios de base de datos implementados</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
