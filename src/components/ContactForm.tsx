"use client";

import { useState } from "react";
import { ArrowRight, Check, LoaderCircle, MessageCircle } from "lucide-react";
import { contact, whatsappUrl } from "@/content/site";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-bg/80 px-3.5 py-2.5 text-sm text-fg transition-[border-color,box-shadow] duration-150 placeholder:text-muted/60 hover:border-muted/40 focus:border-accent-soft focus:shadow-[0_0_0_3px_rgb(232_134_77/0.15)] focus:outline-none";
const labelCls = "text-sm font-medium text-fg";

// Netlify Forms: los datos se envían al molde estático public/__forms.html
// (Netlify no puede leer formularios generados por React). Netlify guarda cada
// envío y avisa por correo según lo configurado en su panel.
const FORM_NAME = "contacto";
const FORM_ENDPOINT = "/__forms.html";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const f = contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((v, k) => body.append(k, String(v)));
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const sent = status === "sent";

  return (
    <form
      name={FORM_NAME}
      onSubmit={handleSubmit}
      // Si el usuario vuelve a escribir después de enviar, el botón vuelve a su estado normal.
      onChange={() => status !== "sending" && status !== "idle" && setStatus("idle")}
      className="rounded-2xl border border-line bg-bg/60 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm max-sm:-mx-1 sm:p-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Trampa para bots: invisible para personas; si viene llena, Netlify descarta el envío */}
      <p className="hidden">
        <label>
          No llenar: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre" className={labelCls}>
              {f.name}
            </label>
            <input id="nombre" name="nombre" type="text" autoComplete="name" required className={field} />
          </div>
          <div>
            <label htmlFor="empresa" className={labelCls}>
              {f.company}
            </label>
            <input
              id="empresa"
              name="empresa"
              type="text"
              autoComplete="organization"
              className={field}
            />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="telefono" className={labelCls}>
              {f.phone}
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              autoComplete="tel"
              placeholder={f.phonePh}
              required
              className={field}
            />
          </div>
          <div>
            <label htmlFor="correo" className={labelCls}>
              {f.email} <span className="font-normal text-muted">{f.optional}</span>
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              autoComplete="email"
              placeholder={f.emailPh}
              className={field}
            />
          </div>
        </div>
        <div>
          <label htmlFor="mensaje" className={labelCls}>
            {f.message}
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={3}
            placeholder={f.messagePh}
            className={`${field} resize-none`}
          />
        </div>

        {/* Al enviar, el texto del botón se cambia por la confirmación (cruce de 250 ms) */}
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          <span
            className={`inline-flex items-center gap-2 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              sent ? "-translate-y-3 opacity-0" : ""
            }`}
            aria-hidden={sent}
          >
            {status === "sending" ? f.sending : f.submit}
            {status === "sending" ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </span>
          <span
            className={`absolute inset-0 inline-flex items-center justify-center gap-2 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              sent ? "" : "translate-y-3 opacity-0"
            }`}
            aria-hidden={!sent}
          >
            <Check className="size-4" aria-hidden="true" />
            {f.sent}
          </span>
        </button>

        <p aria-live="polite" className={status === "error" ? "text-center text-sm text-red-300" : "sr-only"}>
          {status === "sent" && f.sent}
          {status === "error" && (
            <>
              {f.error}{" "}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {f.errorCta}
              </a>
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
          <span>{f.note}</span>
          <span aria-hidden="true">·</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent-soft"
          >
            <MessageCircle className="size-3.5 text-accent-soft" aria-hidden="true" />
            {contact.chatLink}
            <ArrowRight
              className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </form>
  );
}
