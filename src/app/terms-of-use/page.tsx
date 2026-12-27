import { LegalDocument, legalMetadata } from "@/components/pages/legal";
import { termsOfUse } from "@/content/legal";

export const metadata = legalMetadata(termsOfUse);

export default function Page() {
  return <LegalDocument document={termsOfUse} />;
}
