import { LegalDocument, legalMetadata } from "@/components/pages/legal";
import { accessibilityStatement } from "@/content/legal";

export const metadata = legalMetadata(accessibilityStatement);

export default function Page() {
  return <LegalDocument document={accessibilityStatement} />;
}
