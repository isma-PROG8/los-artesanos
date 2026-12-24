"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: {
    name?: string;
    email?: string;
    message?: string;
  };
};

export async function sendContactMessage(previousState: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactState["errors"] = {};

  if (name.length < 2) {
    errors.name = "Escribe tu nombre (mínimo 2 caracteres).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Escribe un email válido.";
  }

  if (message.length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Revisa los campos marcados.", errors: errors };
  }

  console.log("Nuevo mensaje de contacto:", { name, email, message });

  return {
    status: "success",
    message: "¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.",
    errors: {},
  };
}