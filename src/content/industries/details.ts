import { healthcare } from "./healthcare";
import { fintech } from "./fintech";
import { retail } from "./retail-ecommerce";
import { education } from "./education";
import { travel } from "./travel-hospitality";
import { logistics } from "./logistics";
import { realEstate } from "./real-estate";
import { technology } from "./technology-saas";
import { professional } from "./professional-services";
import { media } from "./media-entertainment";
import type { IndustryProfile } from "./types";

const profiles: readonly IndustryProfile[] = [fintech, retail, education, travel, logistics, realEstate, technology, professional, media];
const bySlug = new Map(profiles.map((profile) => [profile.slug, profile]));
export function getIndustryProfile(slug: string) { return bySlug.get(slug); }
export function getIndustryMetadata(slug: string) { return slug === "healthcare" ? healthcare : getIndustryProfile(slug); }
