'use client'

import { useState, useEffect } from 'react'
import CoquipuntosButton from '@/components/CoquipuntosButton'

export default function Home() {
  const [count, setCount] = useState<number>(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCount()
  }, [])

  const fetchCount = async () => {
    try {
      const response = await fetch('/api/coquipuntos')
      const data = await response.json()
      setCount(data.count || 0)
    } catch (error) {
      console.error('Error fetching count:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRedeem = async () => {
    try {
      const response = await fetch('/api/coquipuntos', {
        method: 'POST',
      })
      const data = await response.json()
      if (data.success) {
        setCount(data.count)
      }
    } catch (error) {
      console.error('Error redeeming:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-palette-lightest via-palette-light to-palette-medium">
        <div className="text-palette-dark text-2xl">Cargando...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-palette-lightest via-palette-light to-palette-medium p-4">
      <div className="text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold text-palette-dark mb-8">
          Coquipuntos
        </h1>
        
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-float">🥥</div>
        </div>

        <CoquipuntosButton onRedeem={handleRedeem} />

        <div className="mt-12">
          <div className="text-2xl md:text-3xl font-semibold text-palette-dark mb-2">
            Total de Coquipuntos
          </div>
          <div className="text-5xl md:text-7xl font-bold text-palette-dark drop-shadow-lg">
            {count.toLocaleString()}
          </div>
        </div>
      </div>
    </main>
  )
}

