/** Proposed editorial model. Records are not public until both gates pass. */
export type Localized = { es: string; en: string };
export type PortfolioAsset = { src: string; alt: Localized; kind: "image" | "video"; authorization: "authorized" | "pending"; evidence: string };
export type PortfolioProject = {
  id: string;
  title: Localized;
  description: Localized;
  category: string;
  industry: Localized;
  kind: "client" | "own-product" | "prototype";
  status: "draft" | "implemented" | "in-development" | "proof-of-concept";
  technologies: string[];
  assets: PortfolioAsset[];
  evidence: string[];
  relatedServices: string[];
  verifiedResults: Localized[];
  verification: "verified" | "pending";
  publicationAuthorization: "authorized" | "pending";
  seo: { title: Localized; description: Localized };
};

export function publishableProjects(projects: PortfolioProject[]): PortfolioProject[] {
  return projects.filter((p) => p.status !== "draft" && p.verification === "verified" && p.publicationAuthorization === "authorized" && p.assets.every((asset) => asset.authorization === "authorized"));
}

// No client project has yet passed the evidence and authorization review.
export const projects: PortfolioProject[] = [];
