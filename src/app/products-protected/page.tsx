'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { ProductGrid } from '@/components/ProductGrid'
import { SearchBar } from '@/components/SearchBar'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { useAuth } from '@/stores/authStore'

/**
 * Página de Productos Protegida
 * 
 * Esta página requiere que el usuario esté autenticado para acceder.
 * Es un ejemplo de cómo usar el componente ProtectedRoute.
 */
export default function ProductsProtectedPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const { userEmail, userRole } = useAuth()

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products', searchQuery, selectedCategory],
    queryFn: async () => {
      if (searchQuery) {
        return api.searchProducts(searchQuery)
      }
      if (selectedCategory) {
        return api.getProductsByCategory(selectedCategory)
      }
      return api.getProducts()
    },
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: api.getCategories,
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setSelectedCategory('')
  }

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setSearchQuery('')
  }

  return (
    <ProtectedRoute allowedRoles={['cliente', 'admin']}>
      <main className="min-h-screen">
        <Header />
        
        {/* Hero Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-3xl font-light tracking-widest text-foreground mb-4">
                PRODUCTOS EXCLUSIVOS
              </h1>
              <p className="text-sm text-muted-foreground max-w-md mx-auto font-light tracking-wide mb-4">
                Área exclusiva para usuarios autenticados
              </p>
              
              {/* Información del usuario */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 max-w-md mx-auto">
                <p className="text-sm text-green-800">
                  <strong>Bienvenido:</strong> {userEmail}
                </p>
                <p className="text-xs text-green-600 mt-1">
                  Rol: {userRole}
                </p>
              </div>
              
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-12 bg-background border-t border-border/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleCategorySelect('')}
                className={`text-xs font-light tracking-widest transition-colors duration-300 border-b pb-1 ${
                  selectedCategory === '' 
                    ? 'text-foreground border-foreground' 
                    : 'text-muted-foreground border-transparent hover:text-foreground hover:border-foreground'
                }`}
              >
                TODOS
              </button>
              {categories?.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.name)}
                  className={`text-xs font-light tracking-widest transition-colors duration-300 border-b pb-1 ${
                    selectedCategory === category.name 
                      ? 'text-foreground border-foreground' 
                      : 'text-muted-foreground border-transparent hover:text-foreground hover:border-foreground'
                  }`}
                >
                  {category.name.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            {searchQuery && (
              <div className="text-center mb-8">
                <h2 className="text-lg font-light tracking-widest text-foreground mb-2">
                  RESULTADOS DE BÚSQUEDA
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                  &quot;{searchQuery}&quot; - {products?.length || 0} productos encontrados
                </p>
              </div>
            )}
            
            {selectedCategory && (
              <div className="text-center mb-8">
                <h2 className="text-lg font-light tracking-widest text-foreground mb-2">
                  CATEGORÍA: {selectedCategory.toUpperCase()}
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                  {products?.length || 0} productos en esta categoría
                </p>
              </div>
            )}

            <ProductGrid title="" />
          </div>
        </section>

        <Footer />
      </main>
    </ProtectedRoute>
  )
}
