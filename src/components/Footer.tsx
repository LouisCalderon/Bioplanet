'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-light tracking-wider mb-6">CREACIONES BIOPLANET</h3>
            <p className="text-xs text-muted-foreground mb-8 max-w-md font-light tracking-wide leading-relaxed">
              Moda sostenible y creativa para el futuro del planeta. Diseñamos prendas únicas 
              que respetan el medio ambiente y promueven la conciencia ecológica.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-foreground/60 hover:text-foreground transition-colors duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-foreground transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-foreground transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-light tracking-widest mb-6">ENLACES RÁPIDOS</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/mujeres" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                  MUJERES
                </Link>
              </li>
              <li>
                <Link href="/hombres" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                  HOMBRES
                </Link>
              </li>
              <li>
                <Link href="/nuevos" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                  NUEVOS LANZAMIENTOS
                </Link>
              </li>
              <li>
                <Link href="/sostenible" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                  SOSTENIBILIDAD
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-light tracking-widest mb-6">CONTACTO</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-muted-foreground">
                <Mail className="h-3 w-3 mr-3" />
                <a href="mailto:info@creacionesbioplanet.com" className="text-xs hover:text-foreground transition-colors duration-300 font-light">
                  info@creacionesbioplanet.com
                </a>
              </li>
              <li className="flex items-center text-muted-foreground">
                <Phone className="h-3 w-3 mr-3" />
                <a href="tel:+573001234567" className="text-xs hover:text-foreground transition-colors duration-300 font-light">
                  +57 300 123 4567
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-muted-foreground font-light">
              © 2024 CREACIONES BIOPLANET. TODOS LOS DERECHOS RESERVADOS.
            </p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <Link href="/terminos" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                TÉRMINOS Y CONDICIONES
              </Link>
              <Link href="/privacidad" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                POLÍTICA DE PRIVACIDAD
              </Link>
              <Link href="/envios" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-light tracking-wide">
                ENVÍOS Y DEVOLUCIONES
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
