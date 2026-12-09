import React from 'react'

type NextImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string | { src: string }
  fill?: boolean
  priority?: boolean
  unoptimized?: boolean
}

export default function Image({ src, fill, priority, unoptimized, style, ...rest }: NextImageProps) {
  const resolvedSrc = typeof src === 'string' ? src : (src as { src?: string })?.src || ''
  const fillStyle: React.CSSProperties = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }
    : style || {}
  return <img src={resolvedSrc} style={fillStyle} {...rest} />
}
