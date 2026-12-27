"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/(v2)/contact/actions";
import { Arrow } from "./ui";

const projectTypes = [
  "Site web / e-commerce",
  "Application mobile",
  "Application web / SaaS",
  "Digitalisation de processus",
  "UX/UI design",
  "Maintenance",
  "Autre",
];

const budgets = ["Moins de 2 000 €", "2 000 – 5 000 €", "5 000 – 10 000 €", "10 000 – 25 000 €", "Plus de 25 000 €", "Je ne sais pas encore"];

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-[1.75rem] bg-white p-10 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-lime">
          <svg viewBox="0 0 16 16" fill="none" className="size-6" aria-hidden="true">
            <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight">Message bien reçu !</h2>
        <p className="mx-auto mt-3 max-w-sm text-muted">
          Merci pour votre confiance. Nous revenons vers vous sous 24 h ouvrées pour planifier un premier appel.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6 rounded-[1.75rem] bg-white p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Nom complet" name="name" autoComplete="name" required error={state.errors?.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" required error={state.errors?.email} />
      </div>
      <Field label="Entreprise" name="company" autoComplete="organization" />

      <div className="grid gap-6 sm:grid-cols-2">
        <Select label="Type de projet" name="project" options={projectTypes} />
        <Select label="Budget estimé" name="budget" options={budgets} />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Votre projet <span className="text-violet">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          placeholder="Votre activité, vos objectifs, vos délais…"
          className={inputClass(!!state.errors?.message)}
        />
        {state.errors?.message && <FieldError id="message-error">{state.errors.message}</FieldError>}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Site web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-black disabled:opacity-60"
      >
        {pending ? "Envoi en cours…" : "Envoyer ma demande"}
        {!pending && <Arrow />}
      </button>
      <p className="text-center text-xs text-muted">
        Vos informations servent uniquement à vous recontacter. Aucune prospection, aucun partage.
      </p>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return `mt-2 block w-full rounded-xl border bg-paper px-4 py-3.5 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-violet focus:bg-white focus:ring-4 focus:ring-violet/10 ${
    invalid ? "border-red-400" : "border-line"
  }`;
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600">
      {children}
    </p>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label} {required && <span className="text-violet">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </div>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <select id={name} name={name} defaultValue="" className={inputClass(false)}>
        <option value="" disabled>
          Choisir…
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
