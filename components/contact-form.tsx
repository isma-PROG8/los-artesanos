"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/contacto/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactState = { status: "idle", message: "", errors: {} };

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendContactMessage, initialState);

  return (
    <form action={formAction} className="mt-8 max-w-xl space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Nombre</Label>
        <Input id="name" name="name" type="text" aria-invalid={Boolean(state.errors.name)} />
        {state.errors.name && <p className="text-sm text-destructive">{state.errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" aria-invalid={Boolean(state.errors.email)} />
        {state.errors.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Mensaje</Label>
        <Textarea id="message" name="message" rows={5} aria-invalid={Boolean(state.errors.message)} />
        {state.errors.message && <p className="text-sm text-destructive">{state.errors.message}</p>}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Enviando..." : "Enviar mensaje"}
      </Button>

      {state.message && (
        <p role="status" className={state.status === "success" ? "font-medium text-green-700" : "font-medium text-destructive"}>
          {state.message}
        </p>
      )}
    </form>
  );
}