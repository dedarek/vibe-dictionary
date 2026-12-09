import React from 'react'

type NextLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  prefetch?: boolean
}

export default function Link({ href, prefetch, onClick, ...rest }: NextLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (href.startsWith('/')) e.preventDefault()
        onClick?.(e)
      }}
      {...rest}
    />
  )
}
