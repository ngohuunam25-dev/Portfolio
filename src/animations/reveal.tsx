'use client'
import React, { useRef, useEffect } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProjectItemProps {
  width?: 'fit-content' | '100%'
  className?: string
  children: React.ReactNode
}
const Reveal = ({ children, className, width = 'fit-content' }: ProjectItemProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const mainControls = useAnimation()
  const slideControls = useAnimation()

  useEffect(() => {
    if (isInView) {
      mainControls.start('visible')
      slideControls.start('visible')

    }
  }, [isInView])

  return (
    <div className={cn('relative overflow-hidden', className)} style={{ width }} ref={ref}>
      <motion.div
        initial='hidden'
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
      {/*  add slide div thirty*/}
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: '100%' }
        }}
        initial={'hidden'}
        animate={slideControls}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={'bg-primary absolute top-1 right-0 bottom-1 left-0 z-20'}
      />
    </div>
  )
}

export default Reveal
