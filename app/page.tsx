import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import heroWood from "@/public/images/hero-wood.jpg";
import { Armchair, Paintbrush, House } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RecentProjects from "@/components/recent-projects";
import RecentProjectsSkeleton from "@/components/recent-projects-skeleton";

const services = [
  {
    title: "Muebles a medida",
    description: "Diseñamos y fabricamos mesas, armarios y estanterías adaptados a tu espacio y a tu estilo.",
    icon: Armchair,
  },
  {
    title: "Restauración",
    description: "Recuperamos muebles antiguos respetando su historia: reparación, lijado y acabados tradicionales.",
    icon: Paintbrush,
  },
  {
    title: "Carpintería estructural",
    description: "Vigas, escaleras, altillos y revestimientos de madera hechos para durar.",
    icon: House,
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex h-[80vh] items-center justify-center">
        <Image
          src={heroWood}
          alt="Madera apilada en el taller de Carpintería Los Artesanos"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative px-6 text-center text-white">
          <h1 className="text-5xl font-bold">Carpintería Los Artesanos</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg">
            Muebles a medida, restauración y carpintería estructural hechos a mano en nuestro taller.
          </p>
          <Link
            href="/proyectos"
            className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Ver proyectos
          </Link>
        </div>
      </section>

            <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Nuestros servicios</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map(function (service) {
            const Icon = service.icon;
            return (
              <Card key={service.title}>
                <CardHeader>
                  <Icon className="size-8 text-primary" aria-hidden="true" />
                  <CardTitle className="mt-2 font-heading text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      <Suspense fallback={<RecentProjectsSkeleton />}>
        <RecentProjects />
      </Suspense>
    </main>
  );
}