export type WorkProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: {
    /**
     * Local path under `public/` (e.g. "/work/buildmate.png") or approved image URL.
     * Leave empty to show the labelled placeholder until the real screenshot is added.
     */
    src: string;
    alt: string;
    /** Helper path shown in documentation/comments when replacing the placeholder. */
    suggestedPath: string;
  };
};

export const workProjects: WorkProject[] = [
  {
    id: "buildmate",
    title: "BuildMate",
    category: "Category pending verification",
    description:
      "Verified project summary pending approval. No client details, metrics, or technologies have been added yet.",
    image: {
      src: "",
      alt: "BuildMate application screenshot",
      suggestedPath: "/work/buildmate.png",
    },
  },
  {
    id: "ai-powered-lab-security-system",
    title: "AI-Powered Lab Security System",
    category: "Category pending verification",
    description:
      "Verified project summary pending approval. No client details, metrics, or technologies have been added yet.",
    image: {
      src: "",
      alt: "AI-Powered Lab Security System application screenshot",
      suggestedPath: "/work/ai-powered-lab-security-system.png",
    },
  },
  {
    id: "apex-crypto-exchange",
    title: "Apex Crypto Exchange",
    category: "Category pending verification",
    description:
      "Verified project summary pending approval. No client details, metrics, or technologies have been added yet.",
    image: {
      src: "",
      alt: "Apex Crypto Exchange application screenshot",
      suggestedPath: "/work/apex-crypto-exchange.png",
    },
  },
];
