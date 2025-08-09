'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const TopLoader = () => {
  const pathname = usePathname()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame: number
    let completed = false

    const startLoading = () => {
      setVisible(true)
      setProgress(0)

      const animate = () => {
        setProgress((prev) => {
          if (prev >= 90) return prev
          return prev + Math.random() * 10 
        })
        frame = requestAnimationFrame(animate)
      }

      frame = requestAnimationFrame(animate)
    }

    const finishLoading = () => {
      cancelAnimationFrame(frame)
      setProgress(100)
      setTimeout(() => {
        setVisible(false)
        setProgress(0)
      }, 300)
    }

    startLoading()

    const timer = setTimeout(() => {
      completed = true
      finishLoading()
    }, 1000) 
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      if (!completed) finishLoading()
    }
  }, [pathname])

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-primary z-[9999] transition-opacity duration-300"
      style={{
        width: `${progress}%`,
        opacity: visible ? 1 : 0,
      }}
    />
  )
}

export default TopLoader
