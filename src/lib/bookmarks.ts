import { getCollection, type CollectionEntry } from "astro:content";

export type Bookmark = CollectionEntry<"bookmarks">;

// Drafts show up in `npm run dev` but not in the built site. Newest first.
export async function getBookmarks(): Promise<Bookmark[]> {
  const bookmarks = await getCollection("bookmarks", ({ data }) => import.meta.env.DEV || !data.draft);
  return bookmarks.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title));
}

export function bookmarkUrl(bookmark: Bookmark): string {
  return `/bookmarks/${bookmark.id}/`;
}

const typeLabels: Record<Bookmark["data"]["type"], string> = {
  video: "Video",
  article: "Article",
  link: "Link",
};

export function typeLabel(bookmark: Bookmark): string {
  return typeLabels[bookmark.data.type];
}
