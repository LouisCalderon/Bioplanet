'use client'

import { useEffect, useState } from 'react'
import { seedData } from '@/services/seedData'

export function DataInitializer() {
  const [isInitializing, setIsInitializing] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const initializeData = async () => {
      try {
        setIsInitializing(true)
        setMessage('Inicializando datos...')
        await seedData.initializeData()
        setMessage('Datos inicializados correctamente')
      } catch (error) {
        console.error('Error initializing data:', error)
        setMessage('Error al inicializar datos')
      } finally {
        setIsInitializing(false)
      }
    }

    initializeData()
  }, [])

  if (!isInitializing && !message) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-background border border-border rounded-lg p-4 shadow-lg z-50">
      <div className="flex items-center space-x-2">
        {isInitializing && (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-foreground"></div>
        )}
        <span className="text-sm font-light text-foreground">{message}</span>
      </div>
    </div>
  )
}
