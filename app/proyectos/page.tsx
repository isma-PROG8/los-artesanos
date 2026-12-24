import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/data/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Galería de trabajos de Carpintería Los Artesanos: mesas de madera maciza, reformas, restauraciones y escaleras a medida.",
};

export default async function ProjectsPage() {
   // throw new Error("Error de prueba");
    const projects = await getProjects();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">Nuestros proyectos</h1>
      <p className="mt-4 text-muted-foreground">Una selección de trabajos realizados en nuestro taller.</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {projects.map(function (project) {
          return (
            <Link key={project.slug} href={`/proyectos/${project.slug}`}>
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  placeholder="blur"
                  className="h-64 w-full object-cover"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
                <CardHeader>
                  <CardTitle className="font-heading text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{project.materials.join(" · ")}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </main>
  );
}