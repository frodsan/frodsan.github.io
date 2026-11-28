import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getNotes, noteUrl } from "../lib/til";

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: "Francesco · TIL",
    description: "Short notes on things I learn.",
    site: context.site!,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      link: noteUrl(note),
      categories: [note.data.category, note.data.topic].filter((c): c is string => Boolean(c)),
    })),
  });
}
