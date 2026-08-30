import { FadeInView } from "./ui/FadeInView";

const cards = [
  {
    label: "WHOLESALE",
    title: ["Foodcourt,", "restaurants &", "Food Shop."],
    body: "We bake for over 40 local businesses across the city. If you're interested in a wholesale account, get in touch.",
  },
  {
    label: "CUSTOM ORDERS",
    title: ["Wedding,", "Party", "& Celebration."],
    body: "Pemesanan Dengan Jumlah Minimal 10 Pack + Bonus",
  },
];

export function WholesaleSection() {
  return (
    <section className="bg-[hsl(var(--background))] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {cards.map((card, index) => (
            <FadeInView key={card.label} delay={index * 0.12}>
              <div className="border-t-2 border-[hsl(var(--foreground))] pt-8">
                <p className="font-inter font-medium text-[0.65rem] tracking-[0.28em] text-[hsl(var(--accent))] uppercase">
                  {card.label}
                </p>
                <h3 className="font-playfair italic font-normal text-[1.9rem] text-[hsl(var(--foreground))] mt-3 leading-tight">
                  {card.title.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < card.title.length - 1 && <br />}
                    </span>
                  ))}
                </h3>
                <p className="font-inter font-light text-sm text-[hsl(var(--accent))] leading-[1.75] mt-4">
                  {card.body}
                </p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
