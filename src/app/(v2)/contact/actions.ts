"use server";

import { site } from "@/lib/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string, max = 200) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Champ piège invisible : rempli uniquement par les robots.
  if (field(formData, "website")) return { status: "success" };

  const data = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    company: field(formData, "company"),
    project: field(formData, "project"),
    budget: field(formData, "budget"),
    message: field(formData, "message", 5000),
  };

  const errors: ContactState["errors"] = {};
  if (data.name.length < 2) errors.name = "Indiquez votre nom.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Adresse email invalide.";
  if (data.message.length < 10) errors.message = "Décrivez votre projet en quelques mots.";
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Merci de corriger les champs indiqués.", errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // En ligne, ne jamais annoncer un envoi qui n'a pas eu lieu : le message serait perdu.
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] RESEND_API_KEY non défini : message non envoyé.");
      return { status: "error", message: `Le formulaire est momentanément indisponible. Écrivez-nous à ${site.email}.` };
    }
    console.info("[contact] RESEND_API_KEY non défini, message reçu mais non envoyé :", data);
    return { status: "success" };
  }

  const rows = Object.entries(data)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? `${site.name} <onboarding@resend.dev>`,
      to: process.env.CONTACT_TO ?? site.email,
      reply_to: data.email,
      subject: `Nouveau projet — ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html: `<table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Échec de l'envoi :", res.status, await res.text());
    return {
      status: "error",
      message: `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`,
    };
  }

  return { status: "success" };
}
