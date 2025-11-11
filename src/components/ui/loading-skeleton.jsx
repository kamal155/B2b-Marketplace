import { cn } from "@/lib/utils";
function Skeleton({ className, ...props }) {
    return (<div className={cn("animate-pulse rounded-md bg-muted", className)} {...props}/>);
}
// Product Card Skeleton
export function ProductCardSkeleton() {
    return (<div className="bg-card border border-border rounded-lg p-4 space-y-3">
      <Skeleton className="h-48 w-full rounded-md"/>
      <Skeleton className="h-4 w-3/4"/>
      <Skeleton className="h-4 w-1/2"/>
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-20"/>
        <Skeleton className="h-8 w-16"/>
      </div>
    </div>);
}
// Supplier Card Skeleton
export function SupplierCardSkeleton() {
    return (<div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-16 w-16 rounded-lg"/>
        <div className="space-y-2 flex-1">
          <Skeleton className="h-5 w-2/3"/>
          <Skeleton className="h-4 w-1/2"/>
        </div>
      </div>
      <Skeleton className="h-4 w-full"/>
      <Skeleton className="h-4 w-3/4"/>
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-24"/>
        <Skeleton className="h-8 w-20"/>
      </div>
    </div>);
}
// Category Card Skeleton
export function CategoryCardSkeleton() {
    return (<div className="bg-card border border-border rounded-lg p-6 text-center space-y-3">
      <Skeleton className="h-16 w-16 rounded-lg mx-auto"/>
      <Skeleton className="h-5 w-24 mx-auto"/>
      <Skeleton className="h-4 w-16 mx-auto"/>
    </div>);
}
export { Skeleton };
