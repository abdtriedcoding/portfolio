import { ArrowUpRight } from "@/components/editorial/marks";

const links = [
  { label: "Resume", href: "/Abdullah_Resume_FullStack.pdf", download: true },
  { label: "Email", href: "mailto:siddabdullah46@gmail.com", download: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullahsidd/", download: false },
  { label: "GitHub", href: "https://github.com/abdtriedcoding", download: false },
];

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-7 sm:px-8 lg:px-14 xl:px-20">
      <div className="flex flex-col gap-4 text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">Gurugram, India, 2026</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={link.download}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="u-link inline-flex items-center gap-1 text-muted"
            >
              {link.label}
              {link.href.startsWith("http") && <ArrowUpRight className="h-[9px] w-[9px]" />}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
