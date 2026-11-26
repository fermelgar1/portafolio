"use client";

import type { FormEvent } from "react";

interface ContactFormProps {
  /** Vacío = se envía por correo. */
  whatsapp: string;
  email: string;
  messageTemplate: string;
  websiteSuffix: string;
  labels: { name: string; business: string; website: string; websitePlaceholder: string; submit: string };
}

/**
 * Formulario sin backend (compatible con export estático): compone el mensaje y abre
 * WhatsApp (o el cliente de correo si no hay número). Para usar un servicio de formularios, cambia `onSubmit` por un POST.
 */
export function ContactForm({ whatsapp, email, messageTemplate, websiteSuffix, labels }: ContactFormProps) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const fill = (template: string) =>
      template
        .replace("{name}", value("name"))
        .replace("{business}", value("business"))
        .replace("{website}", value("website"));

    const message = fill(messageTemplate) + (value("website") ? fill(websiteSuffix) : "");
    const text = encodeURIComponent(message);
    if (whatsapp) window.open(`https://wa.me/${whatsapp}?text=${text}`, "_blank", "noopener");
    else window.location.href = `mailto:${email}?body=${text}`;
  }

  const field =
    "mt-2 block w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink placeholder:text-ink-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium">
          {labels.name}
        </label>
        <input id="contact-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="contact-business" className="text-sm font-medium">
          {labels.business}
        </label>
        <input id="contact-business" name="business" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="contact-website" className="text-sm font-medium">
          {labels.website}
        </label>
        <input
          id="contact-website"
          name="website"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder={labels.websitePlaceholder}
          className={field}
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-ink transition-colors hover:bg-brand-700"
      >
        {labels.submit}
      </button>
    </form>
  );
}
