import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import matter from "gray-matter";

export type SlideSource = "html" | "speakerdeck";

export type SlideEntry = {
  readonly source: SlideSource;
  readonly href: string;
  readonly talkTitle: string;
  readonly eventTitle?: string;
  readonly description?: string;
  /** YYYY-MM-DD */
  readonly date: string;
  readonly thumbnailUrl?: string;
};

const slidesDir = resolve(import.meta.dirname, "..", "..", "..", "slides");

/**
 * The deck titles follow "<talk title> - <event name>". Split on the last
 * separator so a talk title containing " - " stays intact.
 */
function splitTitle(title: string): { talkTitle: string; eventTitle?: string } {
  const index = title.lastIndexOf(" - ");
  if (index < 0) return { talkTitle: title };
  return {
    talkTitle: title.slice(0, index),
    eventTitle: title.slice(index + " - ".length),
  };
}

function toDateString(value: unknown): string | undefined {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  return undefined;
}

/**
 * Decks without a `date` in their frontmatter (samples and VRT fixtures) are
 * still built, but are left out of the listing.
 */
export function getHtmlSlides(): SlideEntry[] {
  const entries: SlideEntry[] = [];
  for (const name of readdirSync(slidesDir)) {
    const dir = join(slidesDir, name);
    if (!statSync(dir).isDirectory()) continue;
    const source = ["index.md", "index.mdx"]
      .map((file) => join(dir, file))
      .find((path) => existsSync(path));
    if (!source) continue;

    const { data } = matter(readFileSync(source, "utf-8"));
    const date = toDateString(data.date);
    if (!date) continue;

    const title = typeof data.title === "string" ? data.title : name;
    entries.push({
      source: "html",
      href: `/${name}/`,
      ...splitTitle(title),
      description:
        typeof data.description === "string" ? data.description : undefined,
      date,
      thumbnailUrl: existsSync(join(dir, "ogp.png"))
        ? `/${name}/slide-assets/ogp.png`
        : undefined,
    });
  }
  return entries;
}

export function sortByDateDesc(entries: readonly SlideEntry[]): SlideEntry[] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date));
}
