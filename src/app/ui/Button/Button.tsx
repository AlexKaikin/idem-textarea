'use client'

import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '@/app/lib/classNames'
import type { SemanticColor, Size, Variant } from '@/app/types/ui'
import styles from './Button.module.css'

type SharedProps = ComponentProps<'span'> & {
  size?: Size
  color?: SemanticColor
  variant?: Variant
  startSlot?: ReactNode
  endSlot?: ReactNode
  children?: ReactNode
  fullWidth?: boolean
}

type ButtonProps = Omit<ComponentProps<'button'>, 'ref'> & { isPending?: boolean }
type Props = SharedProps & ButtonProps

export function Button(props: Props) {
  const {
    ref,
    size = 'medium',
    color,
    variant = 'contained',
    endSlot,
    children,
    startSlot,
    className,
    isPending,
    disabled,
    fullWidth,
    style,
    ...rest
  } = props

  const textColorValue =
    variant === 'contained'
      ? color
        ? 'var(--colorlight)'
        : `var(--colorheading-inversion)`
      : `var(--${color || 'heading'})`
  const bgColorValue = variant === 'contained' ? `var(--color-${color || 'heading'})` : 'var(--color-bg)'

  return (
    <span ref={ref} className={classNames(styles.btnContainer, fullWidth && styles.fullWidth)}>
      <button
        type="button"
        className={classNames(styles.btn, styles[size], styles[variant], fullWidth && styles.fullWidth, className)}
        disabled={disabled || isPending}
        style={{
          color: textColorValue,
          ...(variant === 'contained' && { backgroundColor: bgColorValue }),
          ...(variant === 'outlined' && { boxShadow: `0 0 0 1px var(--border-color) inset` }),
          ...style,
        }}
        {...(rest as ComponentProps<'button'>)}
      >
        <span className={styles.children}>
          {startSlot}
          {children}
          {endSlot}
        </span>
      </button>
    </span>
  )
}
