import { FadeInView } from "./ui/FadeInView";

const testimonials = [
  {
    quote:
      "The best sourdough I've had outside of San Francisco. They have a real starter, real patience, and it shows.",
    name: "Sarah M.",
    location: "Local resident",
  },
  {
    quote:
      "We've been sourcing croissants from Mourne for our café for three years. Our customers ask for them by name.",
    name: "James T.",
    location: "Café owner",
  },
  {
    quote:
      "Ordered a custom birthday cake. They took time to understand what we wanted and delivered something completely beautiful.",
    name: "Elena R.",
    location: "Customer",
  },
];

export function Testimonials() {
  return (
    <section className="bg-[hsl(var(--muted))] py-16 md:py-24 border-y border-[hsl(var(--border))]">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <FadeInView>
          <h2 className="font-playfair italic font-normal text-[clamp(2rem,3vw,3rem)] text-[hsl(var(--foreground))] text-center">
            What people say.
          </h2>
        </FadeInView>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {testimonials.map((item, index) => (
            <FadeInView key={item.name} delay={index * 0.12}>
              <blockquote>
                <p className="text-[hsl(var(--accent))] text-xs tracking-[0.2em] mb-4">
                  ★★★★★
                </p>
                <p className="font-playfair italic font-normal text-[1.05rem] text-[hsl(var(--foreground))] leading-[1.7]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="font-inter font-light text-[0.72rem] text-[hsl(var(--accent))] tracking-[0.1em] mt-4 uppercase">
                  — {item.name}, {item.location}
                </footer>
              </blockquote>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
