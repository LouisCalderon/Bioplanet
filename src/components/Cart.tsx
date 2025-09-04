'use client'

import Image from 'next/image'
import { ShoppingBag, X, Trash2 } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export function Cart({ isOpen, onClose }: CartProps) {
  const { items, removeFromCart, updateQuantity, total } = useCart()

  if (!isOpen) return null

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-screen w-full max-w-lg bg-background border-l border-border/50">
                 <div className="flex flex-col h-screen">
                     {/* Header */}
           <div className="flex justify-between items-center p-8 border-b border-border/50">
            <h2 className="text-lg font-light tracking-widest text-foreground">
              CARRITO DE COMPRAS
            </h2>
            <button
              onClick={onClose}
              className="text-foreground hover:text-muted-foreground transition-colors duration-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

                     {/* Cart Items */}
           <div className="flex-1 overflow-y-auto p-8 min-h-0">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground font-light mb-4">
                  Tu carrito está vacío
                </p>
                <button
                  onClick={onClose}
                  className="text-xs font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1"
                >
                  CONTINUAR COMPRANDO
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                                 {items.map((item) => (
                   <div key={item.product.id} className="flex items-start space-x-6 pb-8 border-b border-border/30">
                                         {/* Product Image */}
                     <div className="w-24 h-24 bg-muted overflow-hidden flex-shrink-0">
                       <Image
                         src={item.product.image_url || '/placeholder-image.jpg'}
                         alt={item.product.name}
                         width={96}
                         height={96}
                         className="w-full h-full object-cover"
                         unoptimized
                       />
                     </div>
                    
                                         {/* Product Info */}
                     <div className="flex-1 min-w-0">
                       <h3 className="text-sm font-light tracking-wider text-foreground mb-2">
                         {item.product.name.toUpperCase()}
                       </h3>
                       <p className="text-xs text-muted-foreground mb-3 font-light">
                         {formatPrice(item.product.price)} c/u
                       </p>
                       
                       {/* Quantity Controls */}
                       <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-3">
                           <button
                             onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                             className="w-6 h-6 flex items-center justify-center text-xs border border-border/50 hover:bg-muted transition-colors duration-300"
                           >
                             -
                           </button>
                           <span className="text-xs text-foreground w-8 text-center font-light">
                             {item.quantity}
                           </span>
                           <button
                             onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                             className="w-6 h-6 flex items-center justify-center text-xs border border-border/50 hover:bg-muted transition-colors duration-300"
                           >
                             +
                           </button>
                         </div>
                         
                         {/* Remove Button */}
                         <button
                           onClick={() => removeFromCart(item.product.id)}
                           className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                         >
                           <Trash2 className="h-4 w-4" />
                         </button>
                       </div>
                       
                       {/* Subtotal for this item */}
                       <p className="text-xs text-foreground mt-2 font-light">
                         Subtotal: {formatPrice(item.product.price * item.quantity)}
                       </p>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>

                     {/* Footer */}
           {items.length > 0 && (
             <div className="border-t border-border/50 p-8">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-light tracking-wider text-foreground">TOTAL</span>
                <span className="text-lg font-light text-foreground">{formatPrice(total)}</span>
              </div>
              <button className="w-full py-4 text-sm font-light tracking-widest text-foreground border border-foreground/30 hover:bg-foreground hover:text-background transition-all duration-300">
                PROCEDER AL PAGO
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
