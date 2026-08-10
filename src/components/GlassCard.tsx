import type { HTMLAttributes, PropsWithChildren } from 'react'
import { clsx } from 'clsx'

interface GlassCardProps extends PropsWithChildren, HTMLAttributes<HTMLElement> {}

export const GlassCard = ({ children, className, ...props }: GlassCardProps) => (
  <section {...props} className={clsx('glass-card', className)}>{children}</section>
)
