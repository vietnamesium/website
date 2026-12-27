import { name, profiles } from "../data/site";
export default function Footer() {
  return (
    <footer className="frame mt-auto text-center text-sm text-muted">
      <nav aria-label="Profiles" className="flex justify-center gap-6">
        {profiles.map(({ label, href }) => (
          <a key={href} href={href} rel="me">
            {label}
          </a>
        ))}
      </nav>
      <p className="mt-2 text-xs">
        © {new Date().getUTCFullYear()} {name}
      </p>
    </footer>
  );
}
