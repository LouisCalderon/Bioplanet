'use client'

import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-background">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-background/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-foreground px-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider mb-8">
          CREACIONES<br />BIOPLANET
        </h1>
        <p className="text-lg md:text-xl mb-12 max-w-md mx-auto font-light tracking-wide">
          Moda sostenible para el futuro del planeta
        </p>
        <div className="flex flex-col sm:flex-row gap-8 justify-center">
          <Link
            href="/coleccion"
            className="text-sm font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1"
          >
            VER COLECCIÓN
          </Link>
          <Link
            href="/sostenible"
            className="text-sm font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1"
          >
            NUESTRA MISIÓN
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="animate-pulse">
          <svg className="w-4 h-4 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
