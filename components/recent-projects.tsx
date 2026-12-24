import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/data/projects";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default async function RecentProjects() {
  const projects = await getProjects();
  const recentProjects = projects.slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16">
      <h2 className="text-3xl font-bold">Proyectos recientes</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {recentProjects.map(function (project) {
          return (
            <Link key={project.slug} href={`/proyectos/${project.slug}`}>
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  placeholder="blur"
                  className="h-48 w-full object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <CardHeader>
                  <CardTitle className="font-heading text-lg">{project.title}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
      <Link href="/proyectos" className="mt-8 inline-block font-medium text-primary hover:underline">
        Ver todos los proyectos →
      </Link>
    </section>
  );
}