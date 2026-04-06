import { cva } from 'class-variance-authority'

export const textVariants = cva('font-sans', {
  variants: {
    kind: {
      title: 'font-bold text-gray-100',
      text: 'font-normal text-gray-400',
    },
    size: {
      lg: 'text-[32px] leading-6',
      md: 'text-base leading-6',
      sm: 'text-sm leading-5',
    },
  },
  defaultVariants: {
    kind: 'text',
    size: 'md',
  },
})
