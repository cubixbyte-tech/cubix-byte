import { LegalDocument, legalMetadata } from "@/components/pages/legal";
import { privacyPolicy } from "@/content/legal";

export const metadata = legalMetadata(privacyPolicy);

export default function Page() {
  return <LegalDocument document={privacyPolicy} />;
}
