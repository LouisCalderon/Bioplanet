'use client'

/**
 * Página de debug para verificar la configuración
 */
export default function DebugPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Debug - Configuración de Supabase
        </h1>
        
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Variables de Entorno</h2>
          
          <div className="space-y-2">
            <p><strong>NEXT_PUBLIC_SUPABASE_URL:</strong></p>
            <p className="text-sm bg-gray-100 p-2 rounded break-all">
              {supabaseUrl ? `${supabaseUrl.substring(0, 20)}...` : 'NO CONFIGURADA'}
            </p>
            
            <p><strong>NEXT_PUBLIC_SUPABASE_ANON_KEY:</strong></p>
            <p className="text-sm bg-gray-100 p-2 rounded break-all">
              {supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NO CONFIGURADA'}
            </p>
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-600">
              Si las variables aparecen como "NO CONFIGURADA", revisa tu archivo .env.local
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
