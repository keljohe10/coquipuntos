'use client'

import { useState } from 'react'

interface CoquipuntosButtonProps {
  onRedeem: () => Promise<void>
}

interface ConfettiParticle {
  id: number
  x: number
  y: number
  angle: number
  velocity: number
  color: string
  size: number
}

export default function CoquipuntosButton({ onRedeem }: CoquipuntosButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [confetti, setConfetti] = useState<ConfettiParticle[]>([])

  // Colores vibrantes para el confetti
  const confettiColors = [
    '#FF6B6B', // Rojo coral
    '#4ECDC4', // Turquesa
    '#45B7D1', // Azul cielo
    '#FFA07A', // Salmón
    '#98D8C8', // Verde menta
    '#F7DC6F', // Amarillo
    '#BB8FCE', // Púrpura claro
    '#85C1E2', // Azul claro
    '#F1948A', // Rosa salmón
    '#52BE80', // Verde esmeralda
    '#F8B739', // Naranja
    '#E74C3C', // Rojo
  ]

  const handleClick = async () => {
    setIsAnimating(true)
    
    // Crear partículas de confetti con propiedades aleatorias
    const newConfetti: ConfettiParticle[] = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      x: 50, // Centro del botón
      y: 50,
      angle: (Math.PI * 2 * i) / 30 + Math.random() * 0.5, // Distribución circular
      velocity: 50 + Math.random() * 50,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      size: 6 + Math.random() * 8,
    }))
    setConfetti(newConfetti)

    await onRedeem()

    // Limpiar confetti después de la animación
    setTimeout(() => {
      setConfetti([])
      setIsAnimating(false)
    }, 1500)
  }

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={isAnimating}
        className={`
          relative z-10
          px-8 py-4 md:px-12 md:py-6
          text-xl md:text-2xl font-bold
          text-white
          bg-gradient-to-r from-palette-dark via-palette-medium to-palette-dark
          border-2 border-palette-dark/40
          rounded-full
          shadow-2xl
          transform transition-all duration-300
          hover:scale-110 hover:shadow-3xl
          active:scale-95
          disabled:opacity-75 disabled:cursor-not-allowed
          ${isAnimating ? 'animate-pulse' : ''}
        `}
      >
        <span className="relative z-10">Redimir Coquipuntos</span>
        
        {/* Efecto de brillo */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-palette-lightest/40 to-transparent animate-pulse-slow"></span>
      </button>

      {/* Confetti animado */}
      {confetti.map((particle) => {
        const endX = Math.cos(particle.angle) * particle.velocity
        const endY = Math.sin(particle.angle) * particle.velocity
        
        return (
          <div
            key={particle.id}
            className="absolute top-1/2 left-1/2 pointer-events-none"
            style={{
              '--end-x': `${endX}px`,
              '--end-y': `${endY}px`,
            } as React.CSSProperties & { '--end-x': string; '--end-y': string }}
          >
            <div
              className="rounded-full"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                boxShadow: `0 0 ${particle.size}px ${particle.color}`,
                animation: `confetti-move 1.5s ease-out forwards`,
              }}
            />
          </div>
        )
      })}

      {/* Partículas de celebración adicionales */}
      {isAnimating && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {Array.from({ length: 20 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 20
            const distance = 100
            const endX = 50 + Math.cos(angle) * distance
            const endY = 50 + Math.sin(angle) * distance
            
            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full animate-confetti"
                style={{
                  transform: `translate(-50%, -50%)`,
                  animationDelay: `${Math.random() * 0.2}s`,
                  backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                  boxShadow: `0 0 8px ${confettiColors[Math.floor(Math.random() * confettiColors.length)]}`,
                }}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

