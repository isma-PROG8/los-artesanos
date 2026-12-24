import ContactForm from "@/components/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntanos tu proyecto: escríbenos y te responderemos lo antes posible con un presupuesto sin compromiso.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">Contacto</h1>
      <p className="mt-4 text-muted-foreground">
        ¿Tienes un proyecto en mente? Escríbenos y te responderemos lo antes posible.
      </p>
      <ContactForm />
    </main>
  );
}