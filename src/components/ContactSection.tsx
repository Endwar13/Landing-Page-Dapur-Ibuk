import { BracketButton } from "./ui/BracketButton";
import { FadeInView } from "./ui/FadeInView";
import { images } from "../lib/images";

const contactBlocks = [
  {
    label: "BAKERY",
    lines: ["14 Chapel Street", "Dublin 2", "D02 VX68"],
  },
  {
    label: "OPENING HOURS",
    lines: ["Mon – Sat  7:00am – 6:00pm", "Sunday  8:00am – 2:00pm"],
  },
  {
    label: "GET IN TOUCH",
    lines: ["hello@mournebakey.com", "+353 1 234 5678"],
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-[hsl(var(--muted))] py-16 md:py-24 border-t border-[hsl(var(--border))]">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          <FadeInView>
            <h2 className="font-playfair italic font-normal text-[clamp(2rem,3vw,2.8rem)] text-[hsl(var(--foreground))] leading-tight">
              Come find us.
            </h2>

            <div className="mt-8 flex flex-col gap-7">
              {contactBlocks.map((block) => (
                <div
                  key={block.label}
                  className="border-t border-[hsl(var(--border))] pt-5"
                >
                  <p className="font-inter font-medium text-[0.62rem] tracking-[0.28em] text-[hsl(var(--accent))] uppercase">
                    {block.label}
                  </p>
                  <div className="mt-2">
                    {block.lines.map((line) => (
                      <p
                        key={line}
                        className="font-inter font-light text-sm text-[hsl(var(--foreground))] leading-[1.75]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <BracketButton variant="dark">[ Order Online ]</BracketButton>
            </div>
          </FadeInView>

          <FadeInView delay={0.15}>
            <div className="aspect-[4/3] bg-[hsl(var(--muted))] border border-[hsl(var(--border))] overflow-hidden">
              <img
                src={images.storefront}
                alt="Charming artisan bakery storefront on Chapel Street"
                className="object-cover object-center w-full h-full"
              />
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
