import { getCollection, type CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"til">;

// Drafts show up in `npm run dev` but not in the built site.
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection("til", ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title));
}

export function categorySlug(note: Note): string {
  return note.id.split("/")[0];
}

export function noteUrl(note: Note): string {
  return `/til/${note.id}/`;
}

export function categoryUrl(note: Note): string {
  return `/til/${categorySlug(note)}/`;
}

// Groups notes by category, then by topic. Both levels are sorted by name.
export function groupByCategory(notes: Note[]) {
  const categories = new Map<string, { slug: string; name: string; topics: Map<string, Note[]> }>();
  for (const note of notes) {
    const slug = categorySlug(note);
    if (!categories.has(slug)) categories.set(slug, { slug, name: note.data.category, topics: new Map() });
    const topics = categories.get(slug)!.topics;
    const topic = note.data.topic ?? "";
    if (!topics.has(topic)) topics.set(topic, []);
    topics.get(topic)!.push(note);
  }
  return [...categories.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({
      ...c,
      topics: [...c.topics.entries()].sort(([a], [b]) => a.localeCompare(b)),
    }));
}

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
