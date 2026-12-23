import { Suspense } from "react";

import { ExploreCausesClient } from "@/components/sections/explore-causes-client";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = { title: "Explore Causes" };

export default function CausesPage() {
  return (
    <Suspense fallback={<div className="container-page py-16"><Skeleton className="h-96 w-full" /></div>}>
      <ExploreCausesClient />
    </Suspense>
  );
}
