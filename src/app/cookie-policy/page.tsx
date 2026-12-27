import { LegalDocument, legalMetadata } from "@/components/pages/legal";
import { cookiePolicy } from "@/content/legal";

export const metadata = legalMetadata(cookiePolicy);

export default function Page() {
  return <LegalDocument document={cookiePolicy} />;
}
