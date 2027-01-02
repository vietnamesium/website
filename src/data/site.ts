import { getCollection } from "astro:content";

export const name = "Minh Thanh Nguyen";
export const contact = "minhthanh [at] princeton [dot] edu";
export const sections = [
  { label: "ABOUT", href: "/" },
  { label: "RESEARCH", href: "/research/" },
  { label: "PROJECTS", href: "/projects/" },
  { label: "COURSEWORK", href: "/coursework/" },
  { label: "BLOG", href: "/blog/" },
  { label: "ART", href: "/art/" },
  { label: "CV", href: "/cv/" },
];
export const linkedIn = "https://www.linkedin.com/in/minhthanhxnguyen";

export async function blogPosts() {
  const entries = await getCollection("blog");
  return entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map(({ id, data }) => ({ ...data, href: `/blog/${id}/` }));
}

export async function projects() {
  const entries = await getCollection("projects");
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, ...data, href: "/projects/" + id + "/" }));
}
