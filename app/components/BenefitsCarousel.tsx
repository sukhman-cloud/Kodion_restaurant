'use client'
import { useEffect, useState } from 'react'

interface Props {
  benefits: string[]
}

export default function BenefitsCarousel({ benefits }: Props) {
  const [current, setCurrent] = useState(0)

  const total = benefits.length

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 3000)

    return () => clearInterval(interval)
  }, [total])

  const getPosition = (index: number) => {
    if (index === current) return 'center'
    if (index === (current - 1 + total) % total) return 'left'
    if (index === (current + 1) % total) return 'right'
    return 'hidden'
  }

  return (
    <div className="relative w-full max-w-5xl mx-auto overflow-hidden py-9">

        <div className="relative flex items-center justify-center h-[300px]">

          {benefits.map((benefit, index) => {
            const position = getPosition(index)

            return (
              <div
                key={index}
                className={`absolute transition-all duration-700 ease-in-out
                ${position === 'center' && 'scale-100 opacity-100 z-30 translate-x-0'}
                ${position === 'left' && '-translate-x-[260px] scale-90 opacity-50 z-20'}
                ${position === 'right' && 'translate-x-[260px] scale-90 opacity-50 z-20'}
                ${position === 'hidden' && 'opacity-0 scale-75 z-0'}
                `}
              >
                <div className="flex items-center justify-center w-[400px] h-[300px] p-6 rounded-2xl 
                bg-white dark:bg-black 
                shadow-xl border border-gray-200 dark:border-gray-800
                backdrop-blur-md">

                  <p className="text-4xl font-semibold text-gray-800 dark:text-gray-200 text-center">
                    {benefit}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {benefits.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-3 w-3 rounded-full transition-all duration-300
                ${index === current
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 w-6'
                  : 'bg-gray-400 dark:bg-gray-600'}
              `}
            />
          ))}
        </div>
    </div>
  )
}
