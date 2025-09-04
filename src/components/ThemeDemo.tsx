'use client'

import { useTheme } from '@/hooks/useTheme'

export function ThemeDemo() {
  const { theme, mounted } = useTheme()

  if (!mounted) return null

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-card border border-border rounded-lg p-4 shadow-lg max-w-xs">
        <div className="text-sm text-muted-foreground mb-2">
          <strong>Tema Actual:</strong> <span className="font-medium text-foreground">{theme === 'light' ? 'Claro' : 'Oscuro'}</span>
        </div>
        <div className="text-xs text-muted-foreground mb-3">
          🎨 Paleta de Tweakcn.com aplicada
        </div>
        
        {/* Muestra de colores */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary rounded shadow-sm"></div>
            <span className="text-xs text-muted-foreground">Primary #33971d</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-secondary rounded shadow-sm"></div>
            <span className="text-xs text-muted-foreground">Secondary #0068ff</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent rounded shadow-sm"></div>
            <span className="text-xs text-muted-foreground">Accent #8bdeaf</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-muted rounded shadow-sm"></div>
            <span className="text-xs text-muted-foreground">Muted #e5ffde</span>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground mt-3">
          ✨ UI mejorada con efectos hover
        </div>
      </div>
    </div>
  )
}
