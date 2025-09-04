'use client'

import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { ProductGrid } from '@/components/ProductGrid'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* New Arrivals Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-light tracking-widest text-foreground mb-4">NUEVOS LANZAMIENTOS</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto font-light tracking-wide">
              Descubre nuestras últimas creaciones sostenibles y únicas
            </p>
          </div>
        </div>
        <ProductGrid title="" limit={8} />
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-light tracking-widest text-foreground mb-4">CATEGORÍAS</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto font-light tracking-wide">
              Explora nuestras colecciones por categoría
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Women's Category */}
            <div className="relative group cursor-pointer">
              <div className="aspect-[3/4] bg-background overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-background/10 flex items-center justify-center group-hover:bg-background/20 transition-all duration-500">
                <h3 className="text-foreground text-xl font-light tracking-widest">MUJERES</h3>
              </div>
            </div>

            {/* Men's Category */}
            <div className="relative group cursor-pointer">
              <div className="aspect-[3/4] bg-background overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-background/10 flex items-center justify-center group-hover:bg-background/20 transition-all duration-500">
                <h3 className="text-foreground text-xl font-light tracking-widest">HOMBRES</h3>
              </div>
            </div>

            {/* Accessories Category */}
            <div className="relative group cursor-pointer">
              <div className="aspect-[3/4] bg-background overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80')"
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-background/10 flex items-center justify-center group-hover:bg-background/20 transition-all duration-500">
                <h3 className="text-foreground text-xl font-light tracking-widest">ACCESORIOS</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-2xl font-light tracking-widest text-foreground mb-8">NUESTRA MISIÓN SOSTENIBLE</h2>
              <p className="text-sm text-muted-foreground mb-8 font-light tracking-wide leading-relaxed">
                En CREaciones Bioplanet, creemos en la moda que respeta el planeta. 
                Utilizamos materiales sostenibles y procesos eco-friendly para crear 
                prendas únicas que no comprometen el futuro de las próximas generaciones.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-2xl font-light text-foreground mb-2">100%</div>
                  <div className="text-xs text-muted-foreground font-light tracking-wide">MATERIALES SOSTENIBLES</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-light text-foreground mb-2">0%</div>
                  <div className="text-xs text-muted-foreground font-light tracking-wide">RESIDUOS TÓXICOS</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div 
                className="aspect-square bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-background border-t border-border/50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-light tracking-widest mb-6 text-foreground">ÚNETE A NUESTRA COMUNIDAD</h2>
          <p className="text-sm text-muted-foreground mb-12 font-light tracking-wide">
            Recibe las últimas noticias sobre nuevos lanzamientos, eventos y consejos de sostenibilidad
          </p>
          <div className="flex flex-col sm:flex-row gap-6 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-3 text-foreground bg-transparent border-b border-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-300 text-sm font-light"
            />
            <button className="text-sm font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300 border-b border-foreground/30 hover:border-foreground pb-1">
              SUSCRIBIRSE
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
