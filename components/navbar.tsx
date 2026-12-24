import Link from "next/link";
import LogoIcon from "@/components/logo-icon";

export default function Navbar() {
  return (
    <header className="bg-primary text-primary-foreground">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="flex items-center gap-3 font-heading text-xl font-bold">
          <LogoIcon className="size-10" />
          Carpintería Los Artesanos
        </Link>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:underline">Inicio</Link>
          </li>
          <li>
            <Link href="/sobre-nosotros" className="hover:underline">Sobre nosotros</Link>
          </li>
          <li>
            <Link href="/proyectos" className="hover:underline">Proyectos</Link>
          </li>
          <li>
            <Link href="/contacto" className="hover:underline">Contacto</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}