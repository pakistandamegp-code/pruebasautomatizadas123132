import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export const ServiceCardSkeleton = () => {
  return (
    <Card className="overflow-hidden border-border/50 bg-card">
      <CardContent className="p-0">
        <div className="p-4 md:p-6 text-center">
          {/* Badge skeleton */}
          <div className="absolute top-2 right-2">
            <Skeleton className="h-4 w-16 rounded-full" />
          </div>
          
          {/* Icon skeleton */}
          <Skeleton className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-2xl mb-3 md:mb-4" />
          
          {/* Title skeleton */}
          <Skeleton className="h-4 w-20 mx-auto mb-2" />
          
          {/* Description skeleton */}
          <Skeleton className="h-3 w-full mb-1" />
          <Skeleton className="h-3 w-3/4 mx-auto mb-3 md:mb-4" />
          
          {/* Price skeleton */}
          <Skeleton className="h-4 w-16 mx-auto" />
        </div>
      </CardContent>
    </Card>
  );
};

export const ServiceGridSkeleton = ({ count = 10 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto">
      {Array.from({ length: count }).map((_, index) => (
        <ServiceCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default ServiceCardSkeleton;