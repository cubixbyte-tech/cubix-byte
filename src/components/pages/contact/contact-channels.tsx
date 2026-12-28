"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { directContactContent } from "@/content/contact";
import { copyTextToClipboard } from "@/lib/enquiry-delivery";

export function ContactChannels() {
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  async function handleCopyEmail() {
    const result = await copyTextToClipboard(directContactContent.email);
    if (result.ok) {
      setCopied(true);
      setAnnouncement(`${directContactContent.email} copied to clipboard.`);
      setTimeout(() => setCopied(false), 3000);
    } else {
      setAnnouncement(
        `Could not copy automatically. Please copy ${directContactContent.email} manually.`,
      );
    }
  }

  return (
    <section
      aria-labelledby="direct-contact-title"
      className="border-t border-b border-t-border-strong border-b-border py-12 sm:py-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[52ch]">
          <h2
            id="direct-contact-title"
            className="typography-h3 text-balance text-foreground"
          >
            {directContactContent.heading}
          </h2>
          <p className="typography-body mt-2 text-muted-foreground">
            {directContactContent.description}
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${directContactContent.email}`}>
              <Mail size={16} aria-hidden="true" />
              {directContactContent.email}
            </ButtonLink>
            <Button variant="outline" onClick={handleCopyEmail}>
              {copied ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  Copy Email
                </>
              )}
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={directContactContent.phoneHref} variant="outline">
              <Phone size={16} aria-hidden="true" />
              {directContactContent.phone}
            </ButtonLink>
            <ButtonLink href={directContactContent.whatsappHref} variant="outline">
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp {directContactContent.whatsapp}
            </ButtonLink>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
