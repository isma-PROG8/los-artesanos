import type { StaticImageData } from "next/image";
import oakTable from "@/public/images/oak-table.jpg";
import loftRenovation from "@/public/images/loft-renovation.jpg";
import dresserRestoration from "@/public/images/dresser-restoration.jpg";
import woodenStaircase from "@/public/images/wooden-staircase.jpg";

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: StaticImageData;
  materials: string[];
};

const projects: Project[] = [
  {
    slug: "mesa-roble-macizo",
    title: "Mesa de Roble Macizo",
    description:
      "Mesa de comedor fabricada con tablones de roble macizo seleccionados a mano. Acabado natural al aceite que resalta la veta de la madera y la protege del uso diario.",
    image: oakTable,
    materials: ["Roble macizo", "Aceite natural", "Herrajes de acero"],
  },
  {
    slug: "reforma-loft",
    title: "Reforma Loft",
    description:
      "Reforma integral de un loft con revestimiento de madera en paredes y techo. Incluye un altillo con escalera de acero y peldaños de madera, combinando lo cálido y lo industrial.",
    image: loftRenovation,
    materials: ["Pino tratado", "Acero negro", "Barniz mate"],
  },
  {
    slug: "restauracion-comoda-antigua",
    title: "Restauración de Cómoda Antigua",
    description:
      "Restauración completa de una cómoda de principios del siglo XX. Se repararon los cajones, se recuperó el barniz original y se sustituyeron los tiradores por réplicas de época.",
    image: dresserRestoration,
    materials: ["Cerezo", "Goma laca", "Tiradores de latón"],
  },
  {
    slug: "escalera-madera-a-medida",
    title: "Escalera de Madera a Medida",
    description:
      "Escalera helicoidal diseñada y fabricada a medida, con barandilla curva de madera laminada. Cada pieza se curvó en nuestro taller para adaptarse al espacio.",
    image: woodenStaircase,
    materials: ["Madera laminada de haya", "Hormigón pulido", "Barniz al agua"],
  },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find(function (project) {
    return project.slug === slug;
  });
}