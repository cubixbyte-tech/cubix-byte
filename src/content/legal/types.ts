export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  links?: readonly { label: string; href: string }[];
  preferences?: boolean;
};

export type LegalDocument = {
  title: string;
  slug: string;
  summary: string;
  sections: readonly LegalSection[];
  contactSubject: string;
};
