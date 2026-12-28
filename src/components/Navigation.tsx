import { sections } from "../data/site";

export default function Navigation({ path }: { path: string }) {
  return (
    <header className="frame border-b border-rule">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav aria-label="Main" className="top-links flex flex-wrap justify-center">
        {sections.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            aria-current={
              path === href
                ? "page"
                : href !== "/" && path.startsWith(href)
                  ? "location"
                  : undefined
            }
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
