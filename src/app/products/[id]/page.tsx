'use client'

import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useCart } from '@/contexts/CartContext'
import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [isFavorite, setIsFavorite] = useState(false)

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => api.getProductById(productId),
    enabled: !!productId,
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price)
  }

  if (isLoading) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="pt-20">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="aspect-square bg-muted"></div>
                <div className="space-y-4">
                  <div className="h-8 bg-muted w-3/4"></div>
                  <div className="h-4 bg-muted w-1/2"></div>
                  <div className="h-6 bg-muted w-1/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="pt-20">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center">
              <h2 className="text-lg font-light tracking-widest text-foreground mb-4">
                PRODUCTO NO ENCONTRADO
              </h2>
              <Link 
                href="/products"
                className="text-sm font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1"
              >
                VOLVER A PRODUCTOS
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Back Button */}
          <Link 
            href="/products"
            className="inline-flex items-center text-sm font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            VOLVER A PRODUCTOS
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image_url || '/placeholder-image.jpg'}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-light tracking-widest text-foreground mb-4">
                  {product.name.toUpperCase()}
                </h1>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div>
                <span className="text-2xl font-light text-foreground">
                  {formatPrice(product.price)}
                </span>
              </div>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="text-sm font-light tracking-widest text-foreground mb-4">
                    TALLA
                  </h3>
                  <div className="flex space-x-3">
                                         {product.sizes?.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 text-sm font-light tracking-wider transition-colors duration-300 border ${
                          selectedSize === size
                            ? 'text-foreground border-foreground'
                            : 'text-muted-foreground border-border hover:text-foreground hover:border-foreground'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <div>
                <span className={`text-sm font-light tracking-widest ${
                  product.in_stock 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {product.in_stock ? 'EN STOCK' : 'AGOTADO'}
                </span>
              </div>

              {/* Actions */}
              <div className="flex space-x-4">
                <button
                  onClick={() => addToCart(product)}
                  disabled={!product.in_stock}
                  className="flex-1 py-3 text-sm font-light tracking-widest text-foreground border border-foreground/30 hover:bg-foreground hover:text-background transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  AGREGAR AL CARRITO
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 transition-all duration-300 border border-foreground/30 ${
                    isFavorite 
                      ? 'text-foreground border-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:border-foreground'
                  }`}
                >
                  <Heart className="h-4 w-4" />
                </button>
              </div>

              {/* Category */}
              <div>
                <span className="text-xs text-muted-foreground font-light tracking-widest">
                  CATEGORÍA: {product.category.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
