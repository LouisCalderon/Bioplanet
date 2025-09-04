'use client'

import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme()

  // Evitar hidratación incorrecta
  if (!mounted) {
    return (
      <button className="text-foreground hover:text-muted-foreground transition-colors duration-300">
        <div className="w-4 h-4 bg-muted rounded animate-pulse" />
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="text-foreground hover:text-muted-foreground transition-colors duration-300"
      aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  )
}
