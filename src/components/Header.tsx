'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingBag, Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { Cart } from './Cart'
import UserMenu from './auth/UserMenu'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/stores/authStore'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { itemCount } = useCart()
  const { isAuthenticated } = useAuth()

  const categories = [
    { name: 'Productos', href: '/products' },
    { name: 'Mujeres', href: '/products?category=mujeres' },
    { name: 'Hombres', href: '/products?category=hombres' },
    { name: 'Accesorios', href: '/products?category=accesorios' },
    { name: 'Sostenible', href: '/sostenible' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-light tracking-wider text-foreground">
            CREACIONES BIOPLANET
          </Link>

          {/* Desktop Navigation - Centered like Marine Serre */}
          <nav className="hidden md:flex space-x-12">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-sm font-light tracking-wider text-foreground hover:text-muted-foreground transition-colors duration-300"
              >
                {category.name.toUpperCase()}
              </Link>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-6">
            <button className="text-foreground hover:text-muted-foreground transition-colors duration-300">
              <Search className="h-4 w-4" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-foreground hover:text-muted-foreground transition-colors duration-300"
            >
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            
            {/* Menú de usuario o botón de login */}
            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <Link
                href="/login"
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors duration-300"
              >
                Iniciar Sesión
              </Link>
            )}
            
            <ThemeToggle />
            <button
              className="md:hidden text-foreground hover:text-muted-foreground transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/50 py-6">
            <nav className="flex flex-col space-y-6">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="text-sm font-light tracking-wider text-foreground hover:text-muted-foreground transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name.toUpperCase()}
                </Link>
              ))}
              
              {/* Enlace de login en móvil */}
              <div className="pt-4 border-t border-border/50">
                {isAuthenticated ? (
                  <div className="flex flex-col space-y-2">
                    <span className="text-sm text-muted-foreground">Sesión iniciada</span>
                    <UserMenu />
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    INICIAR SESIÓN
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
      
      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  )
}
