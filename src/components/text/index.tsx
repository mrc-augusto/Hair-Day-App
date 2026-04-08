import type { VariantProps } from 'class-variance-authority'
import { createElement, type JSX, type ReactNode } from 'react'
import { textVariants } from './text-variants'

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof JSX.IntrinsicElements
  children: ReactNode
  className?: string
}

export function Text({
  as = 'span',
  kind,
  size,
  className,
  children,
  ...props
}: TextProps) {
  return createElement(
    as,
    {
      className: textVariants({ kind, size, className }),
      ...props,
    },
    children
  )
}
