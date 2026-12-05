import { getCollection } from "astro:content";
import { parse } from "yaml";
import copyRaw from "../data/copy.yaml?raw";
import resumeRaw from "../data/resume.yaml?raw";
import resumeJpRaw from "../data/resume-jp.yaml?raw";
import sectionsRaw from "../data/sections.yaml?raw";

/** Site copy (src/data/copy.yaml). Placeholders in [brackets] until Luca writes them. */
export const copy = parse(copyRaw);

/** Prefix an internal path with the configured base. Always use this for internal links. */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base + (path.startsWith("/") ? path : `/${path}`);
}

/**
 * Show drafts while developing, hide them from production builds. Lens of Truth
 * previews the site as published by starting dev with LENS_DRAFTS=0 (its Drafts
 * switch sets 1).
 */
export const SHOW_DRAFTS = import.meta.env.DEV && process.env.LENS_DRAFTS !== "0";

/** A value still waiting for Luca. Such values are never rendered. */
export function isTodo(value: unknown): boolean {
  return typeof value === "string" && value.includes("TODO(Luca)");
}

/** Strip TODO placeholders out of YAML data, recursively. Empty objects/arrays are dropped. */
export function clean<T>(value: T): T | undefined {
  if (isTodo(value)) return undefined;
  if (Array.isArray(value)) {
    const out = value.map(clean).filter((v) => v !== undefined);
    return (out.length ? out : undefined) as T | undefined;
  }
  if (value && typeof value === "object") {
    const out = Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, clean(v)]).filter(([, v]) => v !== undefined),
    );
    return (Object.keys(out).length ? out : undefined) as T | undefined;
  }
  return value;
}

export async function publishedPages() {
  return getCollection("pages", ({ data }) => SHOW_DRAFTS || !data.draft);
}

/** Whether the research page (in the docs collection) is published. */
export async function researchPublished() {
  return (await getCollection("docs", ({ id, data }) => id === "research" && (SHOW_DRAFTS || !data.draft))).length > 0;
}

/** Sections marked `draft: true` in src/data/sections.yaml. */
const sections = (parse(sectionsRaw) ?? {}) as Record<string, { draft?: boolean } | null>;
/** Whether the section a site path belongs to (/garden/, /garden/currently/) is a draft. */
export function sectionDraft(path: string) {
  const name = path.split("/")[1] ?? "";
  return !!sections[name]?.draft;
}
/** Whether a site path is in a draft section that this build hides (production, or Lens with Drafts off). */
export function sectionHidden(path: string) {
  return !SHOW_DRAFTS && sectionDraft(path);
}

/** Main navigation: the site's five sections. */
const NAV = [
  { href: "/docs/", label: "Docs" },
  { href: "/cv/", label: "CV" },
  { href: "/garden/", label: "Garden" },
  { href: "/japanese/", label: "Japanese" },
  { href: "/about/", label: "About" },
];

/** Pages that exist only once their entry is published (drafts are hidden in production). */
const GATED = [
  { href: "/research/", entry: "research" },
  { href: "/garden/currently/", entry: "currently" },
];

/** IDs of published entries: the pages collection, plus "research" once it is published. */
async function liveEntries() {
  const live = new Set((await publishedPages()).map((p) => p.id));
  if (await researchPublished()) live.add("research");
  return live;
}

/** Main navigation. */
export async function navItems() {
  return NAV.filter((i) => !sectionHidden(i.href));
}

/** Whether a site path can be linked: false for a page whose entry is still a draft in production. */
export async function isPublished(href: string) {
  if (sectionHidden(href)) return false;
  const entry = GATED.find((i) => i.href === href)?.entry;
  return !entry || (await liveEntries()).has(entry);
}

/** The Japanese section's pages, in title order: drafts only while developing. */
export async function japanesePages() {
  const pages = await getCollection("japanese", ({ data }) => SHOW_DRAFTS || !data.draft);
  return pages.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

/** The first section of the Currently page (its heading, then its lines), if the page is published. */
export async function currentlySnippet() {
  const now = (await publishedPages()).find((p) => p.id === "currently");
  const lines = now?.body?.split(/^## /m)[1]?.split("\n").filter(Boolean);
  return lines ? { heading: lines[0], text: lines.slice(1).join(" ") } : undefined;
}

/**
 * The resume versions, for the switch at the top of each: full name and short label (from its
 * data file), address, PDF, and the file name the PDF downloads as.
 */
export function resumeVersions() {
  const field = (raw: string, key: string, fallback: string) => {
    const v = (parse(raw) as Record<string, unknown> | null)?.[key];
    return typeof v === "string" && v.trim() && !isTodo(v) ? v : fallback;
  };
  return [
    {
      label: field(resumeRaw, "version", "Physics"), short: field(resumeRaw, "short", "PHY"),
      href: "/resume/", pdf: "/resume.pdf", download: "Simeoni_Resume_Physics.pdf",
    },
    {
      label: field(resumeJpRaw, "version", "Japanese"), short: field(resumeJpRaw, "short", "JP"),
      href: "/resume/jp/", pdf: "/resume-jp.pdf", download: "Simeoni_Resume_Japanese.pdf",
    },
  ];
}

/** Work-in-progress state of a content entry's data (status: wip, see src/content.config.ts). */
export function wipState(data: { status?: string; wip?: { content?: string } }) {
  const wip = data.status === "wip";
  return { wip, showBody: !wip || data.wip?.content === "show" };
}
