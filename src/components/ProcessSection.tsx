import { BracketButton } from "./ui/BracketButton";
import { FadeInView, StaggerContainer } from "./ui/FadeInView";
import { images } from "../lib/images";

const steps = [
  {
    number: "01",
    title: "The Starter",
    description: "Our sourdough culture has been alive for over ten years.",
  },
  {
    number: "02",
    title: "The Shaping",
    description: "Every loaf is formed by hand, never by machine.",
  },
  {
    number: "03",
    title: "The Bake",
    description: "Stone deck ovens, extreme heat, steam injection.",
  },
];

export function ProcessSection() {
  return (
    <section id="menu" className="bg-[hsl(var(--muted))] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <FadeInView className="md:-ml-8 order-2 md:order-1">
            <div className="aspect-[3/4] overflow-hidden w-full">
              <img
                src={images.process}
                alt="Baker's hands dusting flour on shaped dough"
                className="object-cover object-center w-full h-full"
              />
            </div>
          </FadeInView>

          <div className="order-1 md:order-2">
            <FadeInView>
              <p className="font-inter font-medium text-[0.65rem] tracking-[0.28em] text-[hsl(var(--accent))] uppercase">
                OUR PROCESS
              </p>
              <h2 className="font-playfair italic font-normal text-[clamp(2rem,3vw,3rem)] text-[hsl(var(--foreground))] leading-tight mt-3">
                We work slowly —
                <br />
                allowing time to shape
                <br />
                everything.
              </h2>
              <p className="font-inter font-light text-[0.95rem] text-[hsl(var(--accent))] leading-[1.8] mt-6 max-w-sm">
                No shortcuts, no additives. Our sourdough ferments for 24
                hours. Our croissants are laminated over two days. This is how
                good bread is made.
              </p>
            </FadeInView>

            <StaggerContainer className="mt-10 flex flex-col gap-7" staggerDelay={0.15}>
              {steps.map((step) => (
                <div key={step.number} className="flex items-start gap-5">
                  <span className="font-playfair italic text-4xl text-[hsl(var(--border))] font-normal leading-none w-10 shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <p className="font-inter font-medium text-sm text-[hsl(var(--foreground))]">
                      {step.title}
                    </p>
                    <p className="font-inter font-light text-sm text-[hsl(var(--accent))] mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </StaggerContainer>

            <FadeInView delay={0.3} className="mt-10">
              <BracketButton variant="dark">[ Learn More ]</BracketButton>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
