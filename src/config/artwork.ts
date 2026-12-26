export const ribbons = {
  hero: ["signature-ribbons.webp", "384 / 612"],
  soft: ["signature-ribbons-soft.webp", "160 / 439"],
  transition: ["signature-ribbons-transition.webp", "300 / 375"],
  closing: ["signature-ribbons-closing.webp", "360 / 326"],
  mobile: ["signature-ribbons-mobile.webp", "160 / 255"],
} as const;

type Segment = {
  asset: keyof typeof ribbons;
  position: "hero" | "upper" | "middle" | "lower" | "closing" | "footer";
  opacity?: number;
  scale?: number;
  mobile?: "light" | "hide";
  tablet?: "light" | "hide";
};

type Flow = {
  variant: "default" | "subtle";
  continuous?: boolean;
  segments: readonly Segment[];
};

export type Artwork = Flow | Flow["variant"] | "hero" | "none";

export const homeArtwork = {
  variant: "default",
  continuous: true,
  segments: [
    { asset: "hero", position: "hero", opacity: 0.62 },
    {
      asset: "transition",
      position: "middle",
      opacity: 0.06,
      scale: 0.8,
      mobile: "hide",
    },
    {
      asset: "closing",
      position: "closing",
      opacity: 0.08,
      scale: 0.85,
      mobile: "hide",
    },
  ],
} satisfies Flow;

export const servicesArtwork = {
  variant: "subtle",
  continuous: true,
  segments: [
    { position: "middle", asset: "transition", opacity: 0.12, mobile: "hide" },
  ],
} satisfies Flow;
