"use client"

import React, { useEffect, useRef } from "react"

interface ShaderProps {
  children?: React.ReactNode
  className?: string
}

export const Shader: React.FC<ShaderProps> = ({ children, className }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

interface ChromaFlowProps {
  intensity?: number
  opacity?: number
}

export const ChromaFlow: React.FC<ChromaFlowProps> = ({ intensity = 0.5, opacity = 0.4 }) => {
  return (
    <div 
      className="absolute inset-0 pointer-events-none animate-chroma"
      style={{
        background: `linear-gradient(45deg, var(--chart-1), var(--chart-2), var(--chart-3), var(--chart-1))`,
        backgroundSize: "400% 400%",
        opacity: opacity,
        filter: `blur(${intensity * 100}px)`,
      }}
    />
  )
}

interface SwirlProps {
  speed?: number
  opacity?: number
}

export const Swirl: React.FC<SwirlProps> = ({ speed = 0.4, opacity = 0.2 }) => {
  return (
    <div 
      className="absolute inset-0 pointer-events-none animate-swirl"
      style={{
        background: `radial-gradient(circle at center, var(--chart-4), transparent 70%)`,
        opacity: opacity,
        mixBlendMode: "overlay",
        animationDuration: `${20 / speed}s`,
      }}
    />
  )
}
