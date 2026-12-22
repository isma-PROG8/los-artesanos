import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjects, getProjectBySlug } from "@/data/projects";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(function (project) {
    return { slug: project.slug };
  });
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: `${project.title} | Carpintería Los Artesanos`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">{project.title}</h1>
      <Image
        src={project.image}
        alt={project.title}
        placeholder="blur"
        quality={90}
        className="mt-8 max-h-[70vh] w-full rounded-lg object-cover"
        sizes="(min-width: 1152px) 1152px, 100vw"
      />
      <p className="mt-8 text-lg leading-relaxed">{project.description}</p>
      <h2 className="mt-10 text-2xl font-bold">Materiales utilizados</h2>
      <ul className="mt-4 list-disc pl-6">
        {project.materials.map(function (material) {
          return <li key={material}>{material}</li>;
        })}
      </ul>
    </main>
  );
}