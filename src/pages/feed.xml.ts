import type { APIRoute } from "astro";
import { name } from "../data/site";
export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="utf-8"?>
  <feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
    <title>${name}</title><id>${site}</id>
    <author><name>${name}</name></author>
    <link rel="self" href="${new URL("/feed.xml", site)}"/>
    <link rel="alternate" href="${site}"/>
    <updated>${new Date().toISOString()}</updated>
  </feed>`,
    { headers: { "Content-Type": "application/atom+xml" } },
  );
