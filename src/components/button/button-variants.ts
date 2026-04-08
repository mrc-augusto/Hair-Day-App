import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  `
    flex items-center justify-center rounded-md cursor-pointer transition
  `,
  {
    variants: {
      variant: {
        primary: 'bg-yellow-base hover:border-2 hover:border-yellow-light',
      },
      size: {
        md: 'w-85 h-14 px-4',
      },
      disabled: {
        true: 'pointer-events-none opacity-50',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      disabled: false,
    },
  }
)
