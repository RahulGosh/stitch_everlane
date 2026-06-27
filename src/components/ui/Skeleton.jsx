import { clsx } from 'clsx'

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={clsx('skeleton rounded-none', className)}
      {...props}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="group">
      <Skeleton className="aspect-[3/4] w-full mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  )
}

export function BlogCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-video w-full mb-4" />
      <Skeleton className="h-3 w-1/4 mb-3" />
      <Skeleton className="h-5 w-full mb-2" />
      <Skeleton className="h-3 w-3/4" />
    </div>
  )
}
