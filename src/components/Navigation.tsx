import { name, sections } from "../data/site";

type Props = { path: string; projects: { title: string; href: string }[] };

export default function Navigation({ path, projects }: Props) {
  const links = sections.map(({ label, href }) => (
    <a
      key={href}
      href={href}
      aria-current={
        path === href ? "page" : href !== "/" && path.startsWith(href) ? "location" : undefined
      }
    >
      {label}
    </a>
  ));
  return (
    <header className="frame flex items-center justify-between border-b border-rule">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <button
        type="button"
        aria-label="Open site menu"
        popoverTarget="sidebar"
        className="menu-button"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 5h20M2 12h20M2 19h20" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      </button>
      <aside popover="auto" id="sidebar" aria-label="Site menu">
        <div className="flex items-center justify-between border-b border-rule pb-4">
          <a className="text-lg font-light tracking-tight" href="/">
            {name}
          </a>
          <button
            type="button"
            aria-label="Close site menu"
            className="menu-button"
            popoverTarget="sidebar"
            popoverTargetAction="hide"
          >
            <svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m3 3 14 14M17 3 3 17" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
        <nav aria-label="Site sections" className="drawer-links">
          {links}
        </nav>
        <nav aria-label="Project shortcuts" className="drawer-links border-t border-rule">
          {projects.map(({ title, href }) => (
            <a key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {title}
            </a>
          ))}
        </nav>
      </aside>
      <nav aria-label="Main" className="top-links flex items-center">
        {links}
      </nav>
    </header>
  );
}
