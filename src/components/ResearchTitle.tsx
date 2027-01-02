interface Props {
  title: string;
  pdf?: string | null;
  video?: string;
}

export default function ResearchTitle({ title, pdf, video }: Props) {
  const href = video ?? pdf;
  if (!href) return title;

  return (
    <a
      className="research-link"
      href={href}
      type={video ? undefined : "application/pdf"}
      title={video ? "Watch presentation" : "Open PDF"}
    >
      {title}
    </a>
  );
}
