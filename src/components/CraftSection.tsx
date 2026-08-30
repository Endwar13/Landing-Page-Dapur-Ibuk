import { FadeInView } from "./ui/FadeInView";
import { images } from "../lib/images";

export function CraftSection() {
  return (
    <section id="about" className="bg-[hsl(var(--background))] py-16 md:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 items-center">
          <FadeInView className="md:pr-16">
            <p className="font-inter font-medium text-[0.65rem] tracking-[0.28em] text-[hsl(var(--accent))] uppercase mb-5">
              OUR BEST SELLER
            </p>
            <h2 className="font-playfair italic font-normal text-[clamp(2.2rem,3.5vw,3.5rem)] text-[hsl(var(--foreground))] leading-[1.1]">
              WINGKO
              <br />
              MURIA
            </h2>
            <p className="font-inter font-light text-[0.95rem] text-[hsl(var(--accent))] leading-[1.75] mt-5 max-w-xs">
              Made with love, serve with carefully
            </p>
            
          </FadeInView>

          <FadeInView delay={0.15} className="md:-mr-16">
            <div className="aspect-[4/5] overflow-hidden w-full">
              <img
                src={images.craft}
                alt="Freshly baked sourdough loaf and croissants on a wooden board"
                className="object-cover object-center w-full h-full"
              />
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
