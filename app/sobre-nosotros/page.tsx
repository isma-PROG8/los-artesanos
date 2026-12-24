import type { Metadata } from "next";
import Image from "next/image";
import heroWood from "@/public/images/hero-wood.jpg";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Conoce la historia de Carpintería Los Artesanos, taller familiar desde 1987, y nuestro proceso artesanal paso a paso.",
};


const steps = [
  {
    title: "Escuchamos",
    description: "Visitamos tu casa o local, tomamos medidas y hablamos de lo que necesitas y de cómo lo vas a usar.",
  },
  {
    title: "Elegimos la madera",
    description: "Seleccionamos cada tablón a mano: roble, nogal, haya o pino, según el uso y el acabado que buscas.",
  },
  {
    title: "Fabricamos",
    description: "Cortamos, ensamblamos y lijamos en nuestro taller, combinando técnicas tradicionales con maquinaria de precisión.",
  },
  {
    title: "Acabamos y montamos",
    description: "Aplicamos aceites y barnices naturales, y montamos la pieza en su sitio para que quede perfecta.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">Sobre nosotros</h1>

      <section className="mt-10 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Historia del taller</h2>
          <p className="mt-4 leading-relaxed">
            Carpintería Los Artesanos nació en 1987 como un pequeño taller familiar. Empezamos reparando muebles para los vecinos del barrio y, con los años, pasamos a diseñar y fabricar piezas a medida.
          </p>
          <p className="mt-4 leading-relaxed">
            Hoy somos un equipo de cinco carpinteros que mantiene la misma forma de trabajar: sin prisas, con madera de calidad y cuidando cada detalle, como el primer día.
          </p>
        </div>
        <Image
          src={heroWood}
          alt="Tablones de madera apilados en el taller, listos para trabajar"
          placeholder="blur"
          className="h-80 w-full rounded-lg object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">Nuestro proceso artesanal</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2">
          {steps.map(function (step, index) {
            return (
              <li key={step.title} className="rounded-lg bg-card p-6">
                <p className="text-sm font-medium text-primary">Paso {index + 1}</p>
                <h3 className="mt-1 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}