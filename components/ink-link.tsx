import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type InkLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'plain'
  external?: boolean
  className?: string
  download?: boolean
}

export function InkLink({
  href,
  children,
  variant = 'plain',
  external = false,
  className,
  download,
}: InkLinkProps) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'ink-box ink-lift inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground'
          : 'bg-card text-card-foreground',
        className,
      )}
    >
      {children}
      {external && <ArrowUpRight className="size-4" aria-hidden="true" />}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}
