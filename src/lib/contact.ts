import type { PackageSlug } from "../data/site";

// What someone can ask for in the enquiry form
export type ProjectType = "website" | "store" | "software" | "unsure";

// Every "Start a project" button leads to the same form. When we already know
// what they're looking at, the link carries it so the form can fill it in.
export function startProjectLink(options: { type?: ProjectType; package?: PackageSlug } = {}) {
  const query = new URLSearchParams(options).toString();
  return query ? `/start-project?${query}` : "/start-project";
}
