import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "MENU", href: "#menu" },
  { label: "ABOUT", href: "#about" },
  { label: "PRODUCTS", href: "#products" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 bg-[hsl(var(--navbar))] px-6 md:px-10 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-white/55 hover:text-white transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>

          {/* Desktop left links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-inter font-normal text-[0.7rem] tracking-[0.18em] text-white/55 uppercase hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Brand — always centered on mobile */}
          <a
            href="#"
            className="font-playfair italic font-normal text-xl tracking-[0.22em] text-white absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            Dapur Ibuk
          </a>

          {/* Desktop right links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#contact"
              className="font-inter font-normal text-[0.7rem] tracking-[0.18em] text-white/55 uppercase hover:text-white transition-colors"
            >
              FIND US
            </a>
            <a
              href="#contact"
              className="font-inter font-normal text-[0.7rem] tracking-[0.18em] text-white/80 uppercase hover:text-white transition-colors"
            >
              ORDER
            </a>
          </div>

          {/* Mobile spacer for balance */}
          <div className="md:hidden w-5" />
        </div>
      </nav>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[hsl(var(--navbar))] flex flex-col items-center justify-center gap-10">
          <button
            type="button"
            className="absolute top-6 right-6 text-white/55 hover:text-white transition-colors"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
          {[...navLinks, { label: "FIND US", href: "#contact" }, { label: "ORDER", href: "#contact" }].map(
            (link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-inter font-normal text-[0.85rem] tracking-[0.18em] text-white/55 uppercase hover:text-white transition-colors"
              >
                {link.label}
              </a>
            )
          )}
        </div>
      )}
    </>
  );
}
