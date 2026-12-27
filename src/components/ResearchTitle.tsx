export default function ResearchTitle({ title, pdf }: { title: string; pdf?: string | null }) {
  if (!pdf) return title;

  return (
    <a href={pdf} type="application/pdf" title="Open PDF">
      {title}
    </a>
  );
}
