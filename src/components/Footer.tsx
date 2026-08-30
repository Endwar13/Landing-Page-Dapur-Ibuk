import { BracketButton } from "./ui/BracketButton";

const navLinks = [
  "Menu",
  "About",
  "Our Process",
  "Wholesale",
  "Custom Orders",
  "Find Us",
];

export function Footer() {
  return (
    <footer className="bg-[hsl(var(--navbar))] py-12 md:py-14 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div>
            <p className="font-playfair italic font-normal text-xl tracking-[0.22em] text-white">
              MOURNE
            </p>
            <p className="font-inter font-light text-xs text-white/40 tracking-[0.15em] mt-2">
              Artisan Bakery · Dublin
            </p>
            <p className="font-inter font-light text-xs text-white/40 tracking-[0.15em] mt-1">
              Est. 2011
            </p>
          </div>

          {/* Links */}
          <div className="md:text-center">
            <p className="font-inter font-medium text-[0.6rem] tracking-[0.25em] text-white/30 uppercase mb-5">
              NAVIGATE
            </p>
            <nav>
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="font-inter font-light text-sm text-white/55 hover:text-white block mb-3 transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-inter font-medium text-[0.6rem] tracking-[0.25em] text-white/30 uppercase mb-4">
              STAY IN TOUCH
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="h-10 bg-transparent border-b border-white/25 text-white text-sm font-light placeholder:text-white/30 outline-none flex-1 focus:border-white/60 transition-colors"
              />
              <BracketButton variant="light" className="px-4">
                [ → ]
              </BracketButton>
            </div>
            <div className="flex gap-6 mt-6">
              {["Instagram", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="font-inter font-light text-xs text-white/40 hover:text-white/80 tracking-[0.15em] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter font-light text-xs text-white/30">
            © 2026 Mourne Artisan Bakery. All rights reserved.
          </p>
          <p className="font-playfair italic text-sm text-white/25">
            Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
