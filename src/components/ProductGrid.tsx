'use client'

import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { ProductCard } from './ProductCard'
import { Database } from '@/lib/supabaseClient'

type Product = Database['public']['Tables']['products']['Row']

interface ProductGridProps {
  category?: string
  title?: string
  limit?: number
}

export function ProductGrid({ category, title, limit }: ProductGridProps) {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['products', category],
    queryFn: () => category ? api.getProductsByCategory(category) : api.getProducts(),
  })

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        {title && (
          <h2 className="text-2xl font-light tracking-widest text-foreground mb-12">{title}</h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-muted aspect-[3/4] mb-6"></div>
              <div className="space-y-3">
                <div className="h-3 bg-muted"></div>
                <div className="h-2 bg-muted w-3/4"></div>
                <div className="h-3 bg-muted w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <h3 className="text-sm font-light tracking-wider text-foreground mb-4">
            ERROR AL CARGAR PRODUCTOS
          </h3>
          <p className="text-xs text-muted-foreground mb-6 font-light">
            Por favor, intenta de nuevo más tarde.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="text-xs font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1"
          >
            REINTENTAR
          </button>
        </div>
      </div>
    )
  }

  const displayProducts = limit ? products?.slice(0, limit) : products

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {title && (
        <h2 className="text-2xl font-light tracking-widest text-foreground mb-12">{title}</h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {displayProducts?.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
