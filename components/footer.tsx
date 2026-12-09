const links = [
  { label: "Email", href: "mailto:siddabdullah46@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullahsidd/" },
  { label: "GitHub", href: "https://github.com/abdtriedcoding" },
];

export const Footer = () => {
  return (
    <footer className="mt-8 border-t border-line py-7">
      <div className="grid gap-6 text-sm sm:grid-cols-3">
        <p className="font-display text-xl">Full-stack engineer</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-center">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="editorial-link"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-muted sm:text-right">Gurugram, India · 2026</p>
      </div>
    </footer>
  );
};
