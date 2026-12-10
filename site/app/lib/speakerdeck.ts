import { XMLParser } from "fast-xml-parser";
import type { SlideEntry } from "./slides";

const FEED_URL =
  process.env.SPEAKERDECK_RSS_URL ?? "https://speakerdeck.com/berlysia.rss";

/** Decks that are also published as HTML here link back to this site. */
const HTML_SLIDES_PATTERN = /https?:\/\/slides\.berlysia\.net\//;

type RssItem = {
  title?: unknown;
  link?: unknown;
  pubDate?: unknown;
  description?: unknown;
  "media:content"?: { "@_url"?: unknown } | { "@_url"?: unknown }[];
};

function asText(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return undefined;
}

function toEntry(item: RssItem): SlideEntry | undefined {
  const title = asText(item.title);
  const link = asText(item.link);
  const pubDate = asText(item.pubDate);
  if (!title || !link || !pubDate) return undefined;
  if (HTML_SLIDES_PATTERN.test(asText(item.description) ?? "")) {
    return undefined;
  }

  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return undefined;

  const media = [item["media:content"] ?? []].flat();
  return {
    source: "speakerdeck",
    href: link,
    talkTitle: title,
    date: date.toISOString().slice(0, 10),
    thumbnailUrl: asText(media[0]?.["@_url"]),
  };
}

/**
 * Reads the Speaker Deck RSS at build time. A production build fails when
 * the feed cannot be read, so that a deploy never silently drops these decks;
 * the previous deployment stays live instead. In dev it only warns.
 */
export async function getSpeakerDeckSlides(): Promise<SlideEntry[]> {
  try {
    const response = await fetch(FEED_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} from ${FEED_URL}`);
    }
    const parser = new XMLParser({ ignoreAttributes: false });
    const feed = parser.parse(await response.text());
    const items: RssItem[] = [feed?.rss?.channel?.item ?? []].flat();
    return items.flatMap((item) => toEntry(item) ?? []);
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn("[speakerdeck] failed to read the feed:", error);
      return [];
    }
    throw new Error("Failed to read the Speaker Deck feed", { cause: error });
  }
}
