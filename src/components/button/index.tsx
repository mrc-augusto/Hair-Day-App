import type { VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { Text } from '../text'
import { buttonVariants } from './button-variants'

interface ButtonProps
  extends Omit<ComponentProps<'button'>, 'size' | 'disabled'>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  variant,
  size,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonVariants({
        variant,
        size,
        disabled,
        className,
      })}
      {...props}
    >
      <Text kind={'title'} size={'sm'} className="text-gray-900">
        {children}
      </Text>
    </button>
  )
}
