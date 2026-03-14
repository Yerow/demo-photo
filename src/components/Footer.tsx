import Link from "next/link";

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://behance.net", label: "Behance" },
  { href: "https://vimeo.com", label: "Vimeo" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#c8a97e]/20 px-6 py-12 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
        {/* Left - Copyright */}
        <div className="text-center md:text-left">
          <p className="font-sans text-xs tracking-[0.2em] text-white/40 uppercase">
            &copy; 2026 Aela Moreau
          </p>
          <p className="mt-1 font-sans text-xs tracking-wider text-white/25">
            Tous droits r&eacute;serv&eacute;s
          </p>
        </div>

        {/* Center - Credit */}
        <div className="text-center">
          <p className="font-sans text-xs tracking-[0.2em] text-white/40 uppercase">
            Demo project by{" "}
            <a
              href="https://yupa.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c8a97e]/70 transition-colors hover:text-[#c8a97e]"
              data-cursor="grow"
            >
              yupa.dev
            </a>
          </p>
        </div>

        {/* Right - Social links */}
        <div className="flex items-center justify-center gap-8 md:justify-end">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-[0.2em] text-white/40 uppercase transition-colors hover:text-[#c8a97e]"
              data-cursor="grow"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
