import { name, contact, linkedIn } from "../data/site";
export default function Footer() {
  return (
    <footer className="frame mt-auto text-center text-sm text-muted">
      <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3">
        <a href={linkedIn} rel="me">
          LinkedIn
        </a>
        <span className="hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <span>{contact}</span>
      </div>
      <p className="mt-2 text-xs">
        © {new Date().getUTCFullYear()} {name}
      </p>
    </footer>
  );
}
