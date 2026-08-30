import { BracketButton } from "./ui/BracketButton";
import { images } from "../lib/images";

export function InstagramStrip() {
  return (
    <section className="bg-[hsl(var(--background))] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <p className="font-inter font-medium text-[0.65rem] tracking-[0.28em] text-[hsl(var(--accent))] uppercase">
            @mourneartisanbakery
          </p>
          <BracketButton variant="dark">[ Follow Us ]</BracketButton>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {images.instagram.map((src, index) => (
            <div
              key={index}
              className={`aspect-square overflow-hidden cursor-pointer ${
                index >= 3 ? "hidden md:block" : ""
              }`}
            >
              <img
                src={src}
                alt={`Mourne bakery Instagram photo ${index + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
