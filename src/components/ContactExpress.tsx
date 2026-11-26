import type { SiteContent } from "@/content";
import { siteConfig, contactHref, type Locale } from "@/config/site.config";
import { Section } from "./Section";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";

export function ContactExpress({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { contact } = content;
  return (
    <Section id="contacto" title={contact.title} intro={contact.intro}>
      <div className="mx-auto max-w-xl rounded-card border border-line bg-surface-raised p-7 sm:p-9">
        <ContactForm
          whatsapp={siteConfig.contact.whatsapp}
          email={siteConfig.contact.email}
          labels={{
            name: contact.nameLabel,
            business: contact.businessLabel,
            website: contact.websiteLabel,
            websitePlaceholder: contact.websitePlaceholder,
            submit: siteConfig.contact.whatsapp ? contact.submit : contact.submitEmail,
          }}
          messageTemplate={contact.messageTemplate}
          websiteSuffix={contact.websiteSuffix}
        />
        <p className="mt-6 text-center text-sm text-ink-muted">
          {siteConfig.contact.whatsapp ? (
            <>
              <a href={contactHref(locale)} rel="noopener" target="_blank" className="font-semibold text-ink underline underline-offset-4">
                <Icon name="message-circle" className="mr-1 inline size-4 align-[-0.2em]" />
                {contact.whatsappFallback}
              </a>{" "}
              {contact.emailFallback}
            </>
          ) : (
            contact.emailDirect
          )}{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
            <Icon name="mail" className="mr-1 inline size-4 align-[-0.2em]" />
            {siteConfig.contact.email}
          </a>
        </p>
      </div>
    </Section>
  );
}
