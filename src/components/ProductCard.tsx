'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import { Database } from '@/lib/supabaseClient'

type Product = Database['public']['Tables']['products']['Row']
import { useCart } from '@/contexts/CartContext'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const { addToCart } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div
        className="group relative bg-background cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={product.image_url || '/placeholder-image.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Hover overlay with actions */}
          {isHovered && (
            <div className="absolute inset-0 bg-background/5 flex items-center justify-center">
              <div className="flex space-x-4">
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setIsFavorite(!isFavorite)
                  }}
                  className={`p-2 transition-all duration-300 ${
                    isFavorite 
                      ? 'text-foreground' 
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                >
                  <Heart className="h-4 w-4" />
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    addToCart(product)
                    // Mostrar feedback visual
                    const button = e.currentTarget
                    button.classList.add('text-foreground')
                    setTimeout(() => {
                      button.classList.remove('text-foreground')
                    }, 1000)
                  }}
                  className="p-2 text-foreground/60 hover:text-foreground transition-all duration-300"
                >
                  <ShoppingBag className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Size selector */}
          {isHovered && product.sizes && product.sizes.length > 0 && (
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex space-x-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="px-2 py-1 text-xs font-light tracking-wider text-foreground/80 hover:text-foreground transition-colors duration-300 border border-foreground/20 hover:border-foreground/40"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pt-6 pb-4">
          <h3 className="text-sm font-light tracking-wider text-foreground mb-2">
            {product.name.toUpperCase()}
          </h3>
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2 font-light">
            {product.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-sm font-light text-foreground">
              {formatPrice(product.price)}
            </span>
            {!product.in_stock && (
              <span className="text-xs text-muted-foreground font-light">
                AGOTADO
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
