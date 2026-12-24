import { Skeleton } from "@/components/ui/skeleton";

export default function RecentProjectsSkeleton() {
  const placeholders = [1, 2, 3];

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16" aria-busy="true" aria-label="Cargando proyectos recientes">
      <h2 className="text-3xl font-bold">Proyectos recientes</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {placeholders.map(function (placeholder) {
          return (
            <div key={placeholder} className="overflow-hidden rounded-xl bg-card">
              <Skeleton className="h-48 w-full rounded-none" />
              <div className="p-6">
                <Skeleton className="h-5 w-3/4" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}