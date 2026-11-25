import type { SiteContent } from "@/content";
import { siteConfig, whatsappHref, type Locale } from "@/config/site.config";
import { Section } from "./Section";
import { ContactForm } from "./ContactForm";

export function ContactExpress({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { contact } = content;
  return (
    <Section id="contacto" title={contact.title} intro={contact.intro}>
      <div className="mx-auto max-w-xl rounded-card border border-line bg-surface-raised p-7 sm:p-9">
        <ContactForm
          whatsapp={siteConfig.contact.whatsapp}
          labels={{
            name: contact.nameLabel,
            business: contact.businessLabel,
            website: contact.websiteLabel,
            websitePlaceholder: contact.websitePlaceholder,
            submit: contact.submit,
          }}
          messageTemplate={contact.messageTemplate}
          websiteSuffix={contact.websiteSuffix}
        />
        <p className="mt-6 text-center text-sm text-ink-muted">
          <a href={whatsappHref(locale)} rel="noopener" target="_blank" className="font-semibold text-ink underline underline-offset-4">
            {contact.whatsappFallback}
          </a>{" "}
          {contact.emailFallback}{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
            {siteConfig.contact.email}
          </a>
        </p>
      </div>
    </Section>
  );
}
