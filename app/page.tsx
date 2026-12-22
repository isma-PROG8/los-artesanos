import Image from "next/image";
import Link from "next/link";
import heroWood from "@/public/images/hero-wood.jpg";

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
    </main>
  );
}