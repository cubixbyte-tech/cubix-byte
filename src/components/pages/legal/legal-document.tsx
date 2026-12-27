import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { PageShell } from "@/components/shared/page-shell";
import { CookiePreferences } from "@/components/shared/consent/cookie-preferences";
import { servicesArtwork } from "@/config/artwork";
import { siteConfig } from "@/config/site";
import { accessibilityStatement, cookiePolicy, privacyPolicy, termsOfUse, type LegalDocument as Document } from "@/content/legal";

const documents = [privacyPolicy, termsOfUse, cookiePolicy, accessibilityStatement];

export function LegalDocument({ document }: { document: Document }) {
  const email = `mailto:${siteConfig.email}?subject=${encodeURIComponent(document.contactSubject)}`;
  const sections = [...document.sections, { id: "contact", title: "Contact us" }];

  return (
    <PageShell artwork={servicesArtwork} cta={{
      eyebrow: "Get in touch",
      title: "Have a question about this page?",
      description: "Contact CubixByte directly if you need clarification or an accessible alternative.",
      primaryAction: { label: "Email CubixByte", href: email },
    }}>
      <header className="max-w-[65ch] border-b border-border-strong pb-9 [anchor-name:--ribbon-hero]">
        <Eyebrow>Legal and website information</Eyebrow>
        <h1 className="typography-h1 mt-4 text-balance">{document.title}</h1>
        <p className="typography-body-large mt-5 text-muted-foreground">{document.summary}</p>
        <p className="typography-body-small mt-6 border-l-2 border-border-strong pl-3 text-muted-foreground">
          Draft for company and legal review · Effective date pending
        </p>
      </header>
      <div className="mt-10 grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-16">
        <nav aria-label="On this page" className="rounded-xl border border-border bg-background p-5 lg:sticky lg:top-28">
          <h2 className="typography-h4">On this page</h2>
          <ul className="mt-4 space-y-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="typography-body-small inline-flex min-h-8 items-center text-muted-foreground hover:text-primary hover:underline">{section.title}</a>
              </li>
            ))}
          </ul>
          <h2 className="typography-h4 mt-6 border-t border-border pt-5">Related information</h2>
          <ul className="mt-3 space-y-2">
            {documents.filter((item) => item.slug !== document.slug).map((item) => (
              <li key={item.slug}><Link href={`/${item.slug}`} className="typography-body-small inline-flex items-center gap-2 text-primary hover:underline">{item.title}<ArrowUpRight size={14} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0 max-w-[75ch] space-y-10">
          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-border pb-8">
              <h2 className="typography-h3 text-balance">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="typography-body mt-4 max-w-[65ch] text-muted-foreground">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="typography-body mt-4 max-w-[65ch] list-disc space-y-3 pl-5 text-muted-foreground marker:text-primary">
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.links && (
                <ul className="mt-4 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="typography-body-small inline-flex min-h-8 items-center gap-2 text-primary underline underline-offset-4">{link.label}<ArrowUpRight size={14} aria-hidden="true" /></Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.preferences && <div className="mt-5"><CookiePreferences /></div>}
            </section>
          ))}
          <section id="contact" className="scroll-mt-28">
            <h2 className="typography-h3">Contact us</h2>
            <p className="typography-body mt-4 text-muted-foreground">For questions about this page, email <a href={email} className="break-all font-medium text-primary underline underline-offset-4">{siteConfig.email}</a>.</p>
            <ButtonLink href={email} className="mt-5"><Mail size={16} aria-hidden="true" /> Contact CubixByte</ButtonLink>
          </section>
        </article>
      </div>
    </PageShell>
  );
}
