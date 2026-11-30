
'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ImageWithSkeletonProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  aspect?: string
  sizes?: string
  priority?: boolean
}

export default function ImageWithSkeleton({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspect = '16/9',
  sizes = '100vw',
  priority = false,
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${wrapperClassName}`}
      style={{ aspectRatio: aspect }}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-shimmer bg-gray-200" />
      )}

      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={`object-cover object-[center_10%] transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  )
}
