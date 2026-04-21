import { Skeleton } from "@/components/ui/skeleton";

export function MenuCardSkeleton() {
  return (
    <div className="card-elevated animate-pulse space-y-3">
      <Skeleton className="h-48 w-full rounded-md" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <div className="flex justify-between items-center pt-1">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  );
}

export function MenuGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }, (_, i) => `skel-${i}`).map((id) => (
        <MenuCardSkeleton key={id} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="h-screen w-full bg-muted animate-pulse flex items-center justify-center">
      <div className="text-muted-foreground text-sm">Loading experience…</div>
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-3 text-center py-12">
      <Skeleton className="h-10 w-64 mx-auto" />
      <Skeleton className="h-5 w-96 mx-auto" />
    </div>
  );
}

export function ReservationSkeleton() {
  return (
    <div className="max-w-xl mx-auto space-y-5 p-8 card-elevated animate-pulse">
      {Array.from({ length: 5 }, (_, i) => `resv-field-${i}`).map((id) => (
        <div key={id} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
      <Skeleton className="h-12 w-full mt-4" />
    </div>
  );
}
