# Legal and privacy release gate

The four legal pages are review drafts, intentionally noindex and excluded from the public sitemap. Merge to development for testing; do not publish as approved legal notices until the following requirements are completed.

## Company and data-handling approval

- Confirm the registered contracting entity, complete postal address, email provider and actual hosting/email processing locations. A domain registration alone is not a company registration.
- Confirm who may access business enquiries. HR alone may access candidate CVs. Restrict mailbox access, use MFA, avoid forwarding CVs to unauthorized staff, and review access regularly.
- Adopt and enforce the proposed retention schedule: unsuccessful applications 90 days after closure, unsuccessful enquiries 12 months after last substantive contact. Define documented legal holds, backup expiry, secure deletion and separate schedules for employment/client records.
- Assess applicable privacy and employment law for the company and markets served with qualified counsel. Confirm legal bases, relevant rights, provider agreements, transfer safeguards, governing law and any terms limitations. Assign an owner for privacy/accessibility requests.
- Confirm an effective date, remove draft language, approve final terms, and update metadata and sitemap only after sign-off.

## Measurement activation

Optional measurement is off by default. There are no advertising tags or session-replay tools in this integration.

1. Verify the actual Vercel project, commercial-use plan, billing and provider configuration. Enable Web Analytics and Speed Insights in the project only after approval.
2. Audit production network traffic, cookies and browser storage including deployment protection, hosting and external scripts. Record the actual provider retention, reported fields and any cross-border processing.
3. On a controlled test deployment build with `NEXT_PUBLIC_CUBIXBYTE_ANALYTICS_ENABLED=true`. Verify no SDK scripts/measurement requests before acceptance or after rejection; accept and check sanitized page URLs; withdraw and check subsequent requests are blocked (including delayed events). Test navigation, reload, expiry, two tabs and disabled storage. Document actual results and any provider behavior beyond the app's control.
4. Verify keyboard access, 200% zoom, reduced motion, screen readers, mobile and desktop widths, accessible labels and feedback. Fix findings before claiming conformance; WCAG 2.2 AA is a target, not an audit result.
5. After approval set the flag in the Vercel Production environment only and redeploy. Remove the flag and redeploy to disable. Increment the preference version when materially changing measurement purposes/providers. Keep optional scripts gated and do not send personal or form data, custom tracking events or ad tags without separate review.

## Search visibility

Search Console is separate from visitor tracking. Once the canonical production domain is confirmed, an authorized owner should create/verify its property (DNS verification for a domain property), submit the approved sitemap, inspect indexing and monitor crawl reports. Do not add a verification token or DNS record without the authorized account and value. Draft pages remain excluded until approved.

## Current status

The site prepares email drafts for enquiries and applications; it does not upload CVs or store submissions in an application database. Live hosting, mailbox configuration, legal approval, operational retention enforcement, full browser/network tests and Search Console ownership remain release gates, not claims of completion.
