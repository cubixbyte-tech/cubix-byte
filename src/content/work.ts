export type WorkImage = {
  /**
   * Local path under `public/` (e.g. "/work/buildmate.png") or approved image URL.
   * Leave empty to show the labelled placeholder until the real screenshot is added.
   */
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Helper path shown in documentation/comments when replacing the placeholder. */
  suggestedPath: string;
  caption?: string;
};

export type WorkClientInfo = {
  /** Client information stays hidden on the page unless explicitly approved. */
  approved: boolean;
  name?: string;
  industry?: string;
  location?: string;
  note?: string;
};

export type WorkWorkflowStep = {
  step: string;
  title: string;
  description?: string;
};

export type WorkFeature = {
  title: string;
  description?: string;
};

export type WorkCaseStudy = {
  industry?: string;
  projectType?: string;
  intro: string;
  overview: string;
  problem: string;
  solution: string;
  features: (string | WorkFeature)[];
  featuresNote?: string;
  technologies: string[];
  techStackSummary?: string;
  technologiesNote?: string;
  workflow?: WorkWorkflowStep[];
  gallery: WorkImage[];
  /** Optional illustrative mockup used only when `image.src` is empty. */
  mockupVariant?: "buildmate" | "ai-lab-security" | "apex-crypto";
  client?: WorkClientInfo;
};

export type WorkProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: WorkImage;
  caseStudy?: WorkCaseStudy;
};

export const workProjects: WorkProject[] = [
  {
    id: "buildmate",
    title: "BuildMate",
    category: "Construction Management",
    description:
      "A mobile application designed to help construction contractors manage projects, labour payments, material purchases and daily expenses from one workspace.",
    image: {
      src: "/work/buildmate/cover.webp",
      alt: "BuildMate mobile application screenshot",
      suggestedPath: "/work/buildmate/cover.webp",
    },
    caseStudy: {
      industry: "Construction",
      projectType: "Mobile Application",
      intro:
        "A mobile application designed to help construction contractors manage projects, labour payments, material purchases and daily expenses from one workspace.",
      overview:
        "BuildMate simplifies construction project management by bringing financial records and daily transactions into a single mobile application. Contractors can manage multiple projects and maintain separate expense records for each construction site.",
      problem:
        "Managing multiple construction sites involves tracking labour payments, material purchases and daily expenses. Scattered records make financial tracking and project-level reporting difficult.",
      solution:
        "BuildMate provides a centralized, offline-capable workspace where contractors can manage projects, record transactions and review expenses.",
      features: [
        {
          title: "Multiple project management",
          description:
            "Organize multiple construction sites in one workspace with separate records for each project.",
        },
        {
          title: "Daily labour payment tracking",
          description:
            "Log daily labour payments against the relevant construction site as work progresses.",
        },
        {
          title: "Material purchase records",
          description:
            "Keep structured records of material purchases tied to each active project.",
        },
        {
          title: "Project-wise expense tracking",
          description:
            "Maintain isolated expense histories per site so project spending stays clear.",
        },
        {
          title: "Expense categorization",
          description:
            "Group daily transactions into consistent categories for straightforward review.",
        },
        {
          title: "Financial reporting",
          description:
            "Review consolidated project-level expense summaries from recorded transactions.",
        },
        {
          title: "Offline data storage",
          description:
            "Store project and transaction records locally on the device for uninterrupted site use.",
        },
      ],
      technologies: ["Flutter", "Dart", "Riverpod", "SQLite", "GoRouter"],
      techStackSummary:
        "Built with a cross-platform mobile stack focused on predictable state management, structured navigation, and reliable local offline storage.",
      mockupVariant: "buildmate",
      gallery: [
        {
          src: "/work/buildmate/gallery-1.webp",
          width: 1344,
          height: 756,
          alt: "BuildMate dashboard screenshot",
          suggestedPath: "/work/buildmate/gallery-1.webp",
          caption: "Centralized project dashboard for multi-site construction tracking",
        },
        {
          src: "/work/buildmate/gallery-2.webp",
          width: 1344,
          height: 756,
          alt: "BuildMate expense tracking screenshot",
          suggestedPath: "/work/buildmate/gallery-2.webp",
          caption: "Project-wise expense tracking and categorized transaction records",
        },
        {
          src: "/work/buildmate/gallery-3.webp",
          width: 1344,
          height: 756,
          alt: "BuildMate labour payments screenshot",
          suggestedPath: "/work/buildmate/gallery-3.webp",
          caption: "Daily labour payments and material purchase summaries",
        },
      ],
      client: {
        approved: false,
      },
    },
  },
  {
    id: "ai-powered-lab-security-system",
    title: "AI-Powered Lab Security System",
    category: "Artificial Intelligence & Computer Vision",
    description:
      "An AI-powered monitoring system designed to automate laboratory equipment monitoring, identify missing or misplaced equipment, and improve asset accountability through computer vision.",
    image: {
      src: "/work/ai-lab-security/cover.webp",
      alt: "AI-Powered Lab Security System monitoring dashboard",
      suggestedPath: "/work/ai-lab-security/cover.webp",
    },
    caseStudy: {
      industry: "Laboratory & Equipment Monitoring",
      projectType: "AI-Powered Web Application",
      intro:
        "An AI-powered monitoring system designed to automate laboratory equipment monitoring, identify missing or misplaced equipment, and improve asset accountability through computer vision.",
      overview:
        "The AI-Powered Lab Security System combines computer vision, intelligent image analysis and web-based monitoring to track laboratory equipment across multiple workstations. The system captures laboratory images, establishes baseline equipment positions and compares subsequent captures to identify missing or misplaced assets, giving administrators centralized visibility without manually inspecting every workstation.",
      problem:
        "Traditional laboratory equipment monitoring requires frequent manual inspections. Missing keyboards, mice, monitors and other computer equipment can be difficult to identify immediately, particularly when multiple laboratories and workstations are involved. Manual monitoring also makes it difficult to determine where equipment was located and when a potential issue occurred.",
      solution:
        "We developed an intelligent monitoring workflow that combines AI-based object detection with baseline image comparison. The system monitors equipment positions, identifies potential discrepancies and generates alerts containing relevant workstation information, supporting scheduled monitoring as well as manual image capture.",
      features: [
        {
          title: "AI-powered equipment detection",
          description:
            "Automatically analyzes captured laboratory frames to detect workstation equipment.",
        },
        {
          title: "Computer vision object recognition",
          description:
            "Identifies laboratory items such as monitors, keyboards, mice, and related hardware.",
        },
        {
          title: "Baseline image capture",
          description:
            "Establishes reference captures representing expected equipment positions per workstation.",
        },
        {
          title: "Scheduled image monitoring",
          description:
            "Supports automated periodic captures to monitor laboratory status continuously.",
        },
        {
          title: "Manual image capture",
          description:
            "Allows on-demand image capture whenever administrators want an immediate check.",
        },
        {
          title: "Missing equipment detection",
          description:
            "Flags items present in the baseline capture that are absent in a subsequent frame.",
        },
        {
          title: "Misplaced equipment identification",
          description:
            "Highlights equipment whose detected position differs from its assigned workstation baseline.",
        },
        {
          title: "Workstation and PC zone mapping",
          description:
            "Associates detected equipment with specific PC numbers and mapped laboratory zones.",
        },
        {
          title: "Multi-laboratory monitoring",
          description:
            "Centralizes equipment oversight across multiple laboratories and workstation layouts.",
        },
        {
          title: "Equipment status dashboard",
          description:
            "Presents laboratory equipment status clearly inside a centralized web interface.",
        },
        {
          title: "Automated alert generation",
          description:
            "Produces alerts containing workstation details when potential discrepancies are detected.",
        },
        {
          title: "Timestamped monitoring records",
          description:
            "Logs monitoring checks with timestamps to support clear historical review.",
        },
        {
          title: "Baseline and current image comparison",
          description:
            "Compares baseline captures directly against recent monitoring frames to surface changes.",
        },
      ],
      workflow: [
        { step: "01", title: "Capture Baseline Image" },
        { step: "02", title: "Identify Equipment" },
        { step: "03", title: "Map Equipment to Workstation Zones" },
        { step: "04", title: "Capture Monitoring Image" },
        { step: "05", title: "Compare Equipment Positions" },
        { step: "06", title: "Detect Missing or Misplaced Items" },
        { step: "07", title: "Generate Monitoring Alert" },
      ],
      technologies: [
        "Python",
        "OpenCV",
        "YOLOv8",
        "Ultralytics",
        "Computer Vision",
        "Machine Learning",
      ],
      techStackSummary:
        "Combines Python-based image processing with object detection and baseline comparison workflows designed for automated laboratory equipment monitoring.",
      mockupVariant: "ai-lab-security",
      gallery: [
        {
          src: "/work/ai-lab-security/gallery-1.webp",
          width: 1344,
          height: 756,
          alt: "AI-Powered Lab Security System monitoring dashboard",
          suggestedPath: "/work/ai-lab-security/gallery-1.webp",
          caption: "Centralized monitoring dashboard with laboratory overview",
        },
        {
          src: "/work/ai-lab-security/gallery-2.webp",
          width: 1152,
          height: 864,
          alt: "AI-Powered Lab Security System equipment detection view",
          suggestedPath: "/work/ai-lab-security/gallery-2.webp",
          caption: "Computer vision equipment detection and workstation mapping",
        },
        {
          src: "/work/ai-lab-security/gallery-3.webp",
          width: 1344,
          height: 756,
          alt: "AI-Powered Lab Security System alert monitoring view",
          suggestedPath: "/work/ai-lab-security/gallery-3.webp",
          caption: "Automated alert generation and baseline comparison view",
        },
      ],
      client: {
        approved: false,
      },
    },
  },
  {
    id: "apex-crypto-exchange",
    title: "Apex Crypto Exchange",
    category: "FinTech & Cryptocurrency",
    description:
      "A modern cryptocurrency exchange platform concept designed to provide a centralized interface for digital asset discovery, market monitoring and cryptocurrency trading workflows.",
    image: {
      src: "/work/apex-crypto-exchange/cover.webp",
      alt: "Apex Crypto Exchange dashboard screenshot",
      suggestedPath: "/work/apex-crypto-exchange/cover.webp",
    },
    caseStudy: {
      industry: "Digital Assets & Financial Technology",
      projectType: "Web Application",
      intro:
        "A modern cryptocurrency exchange platform concept designed to provide a centralized interface for digital asset discovery, market monitoring and cryptocurrency trading workflows.",
      overview:
        "Apex Crypto Exchange is a cryptocurrency exchange web application designed around a modern trading experience. The platform brings cryptocurrency market information, asset details and trading interfaces into a unified dashboard focused on clear data visualization, intuitive navigation and efficient access to digital asset information.",
      problem:
        "Cryptocurrency markets generate large volumes of continuously changing information. Users need a clear interface for understanding market movements, reviewing digital assets and navigating trading workflows, whereas complex dashboards and poorly organized information can make the trading experience difficult to understand.",
      solution:
        "Apex Crypto Exchange provides a structured, modern cryptocurrency exchange interface that combines market information, asset monitoring and trading-related workflows within a centralized workspace emphasizing readable data presentation, responsive layouts and intuitive user interaction.",
      features: [],
      featuresNote:
        "Implemented feature details are pending verification against the Apex Crypto Exchange source files and documentation. Unverified trading, wallet, or payment claims have been omitted.",
      technologies: [],
      technologiesNote:
        "Technology stack pending verification against the project source code. This section is data-driven and ready to configure in src/content/work.ts once confirmed.",
      mockupVariant: "apex-crypto",
      gallery: [
        {
          src: "/work/apex-crypto-exchange/gallery-1.webp",
          width: 1344,
          height: 756,
          alt: "Apex Crypto Exchange market dashboard",
          suggestedPath: "/work/apex-crypto-exchange/gallery-1.webp",
          caption: "Market dashboard for digital asset discovery and live overview",
        },
        {
          src: "/work/apex-crypto-exchange/gallery-2.webp",
          width: 1344,
          height: 756,
          alt: "Apex Crypto Exchange trading interface",
          suggestedPath: "/work/apex-crypto-exchange/gallery-2.webp",
          caption: "Structured trading interface and order workflow view",
        },
        {
          src: "/work/apex-crypto-exchange/gallery-3.webp",
          width: 1344,
          height: 756,
          alt: "Apex Crypto Exchange portfolio view",
          suggestedPath: "/work/apex-crypto-exchange/gallery-3.webp",
          caption: "Portfolio overview and asset allocation tracking",
        },
      ],
      client: {
        approved: false,
      },
    },
  },
];

export function getWorkCaseStudies(): WorkProject[] {
  return workProjects.filter((project) => Boolean(project.caseStudy));
}

export function getWorkProjectBySlug(slug: string): WorkProject | undefined {
  return workProjects.find(
    (project) => project.id === slug && Boolean(project.caseStudy),
  );
}
