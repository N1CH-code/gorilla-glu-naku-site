import { cn } from '@/lib/utils'

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn('py-24 px-4 md:px-8', className)}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  )
}
