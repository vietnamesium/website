import type { APIRoute } from "astro";
import { blogPosts, projects, sections } from "../data/site";

export const GET: APIRoute = async ({ site }) => {
  const urls = [...sections, ...(await projects()), ...(await blogPosts())].map(
    ({ href }) => "<url><loc>" + new URL(href, site) + "</loc></url>",
  );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
