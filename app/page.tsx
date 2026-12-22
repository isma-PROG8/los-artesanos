import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Carpintería Los Artesanos</h1>
      <p className="mt-2 text-muted-foreground">Prueba de la paleta de colores</p>
      <div className="mt-6 flex gap-4">
        <Button>Principal</Button>
        <Button variant="secondary">Secundario</Button>
        <Button variant="outline">Con borde</Button>
      </div>
    </main>
  );
}