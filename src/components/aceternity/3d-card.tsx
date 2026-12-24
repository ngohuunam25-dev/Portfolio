'use client'

import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface MouseEnterContextValue {
  isMouseEntered: boolean
  is3DEnabled: boolean
}

const MouseEnterContext = createContext<MouseEnterContextValue>({
  isMouseEntered: false,
  is3DEnabled: false
})

/**
 * Aceternity UI 3D Card Container with automatic Mobile (< 768px), Touch, Safari-safe & Reduced Motion fallback.
 */
export function CardContainer({
  children,
  className,
  containerClassName
}: {
  children?: React.ReactNode
  className?: string
  containerClassName?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMouseEntered, setIsMouseEntered] = useState(false)
  const [is3DEnabled, setIs3DEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const desktopMedia = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)')
    const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateCapability = () => {
      const enabled = desktopMedia.matches && !reducedMotionMedia.matches
      setIs3DEnabled(enabled)
      if (!enabled && containerRef.current) {
        containerRef.current.style.transform = 'none'
      }
    }

    updateCapability()
    desktopMedia.addEventListener('change', updateCapability)
    reducedMotionMedia.addEventListener('change', updateCapability)

    return () => {
      desktopMedia.removeEventListener('change', updateCapability)
      reducedMotionMedia.removeEventListener('change', updateCapability)
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!is3DEnabled || !containerRef.current) return
    const { left, top, width, height } = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - left - width / 2) / 22
    const y = (e.clientY - top - height / 2) / 22
    containerRef.current.style.transform = `rotateY(${x.toFixed(2)}deg) rotateX(${(-y).toFixed(2)}deg)`
  }

  const handleMouseEnter = () => {
    if (!is3DEnabled) return
    setIsMouseEntered(true)
  }

  const handleMouseLeave = () => {
    if (!containerRef.current) return
    setIsMouseEntered(false)
    containerRef.current.style.transform = is3DEnabled ? 'rotateY(0deg) rotateX(0deg)' : 'none'
  }

  return (
    <MouseEnterContext.Provider value={{ isMouseEntered, is3DEnabled }}>
      <div
        className={cn('flex items-center justify-center', containerClassName)}
        style={is3DEnabled ? { perspective: '1100px' } : undefined}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            'relative w-full transition-transform duration-200 ease-out will-change-transform',
            className
          )}
          style={is3DEnabled ? { transformStyle: 'preserve-3d' } : undefined}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  )
}

export function CardBody({
  children,
  className
}: {
  children: React.ReactNode
  className?: string
}) {
  const { is3DEnabled } = useContext(MouseEnterContext)
  return (
    <div
      className={cn('w-full', className)}
      style={is3DEnabled ? { transformStyle: 'preserve-3d' } : undefined}
    >
      {children}
    </div>
  )
}

export function CardItem({
  as: Tag = 'div',
  children,
  className,
  translateZ = 0,
  ...rest
}: {
  as?: React.ElementType
  children: React.ReactNode
  className?: string
  translateZ?: number
  [key: string]: unknown
}) {
  const { isMouseEntered, is3DEnabled } = useContext(MouseEnterContext)

  const transformValue =
    is3DEnabled && isMouseEntered ? `translate3d(0px, 0px, ${translateZ}px)` : 'translate3d(0px, 0px, 0px)'

  return (
    <Tag
      className={cn('transition-transform duration-200 ease-out', className)}
      style={is3DEnabled ? { transform: transformValue } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
