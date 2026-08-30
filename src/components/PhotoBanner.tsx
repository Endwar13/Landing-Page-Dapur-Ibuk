import { BracketButton } from "./ui/BracketButton";
import { FadeInView } from "./ui/FadeInView";
import { images } from "../lib/images";

export function PhotoBanner() {
  return (
    <section className="relative h-[240px] md:h-[380px] overflow-hidden">
      <img
        src={images.banner}
        alt="Interior of an artisan bakery with shelves of bread"
        className="absolute inset-0 object-cover object-center w-full h-full"
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(40, 28, 16, 0.55)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 h-full flex flex-col items-center justify-center text-center">
        <FadeInView>
          <h2 className="font-playfair italic font-normal text-[clamp(2rem,4vw,3.5rem)] text-white leading-tight">
            Visit us on
            <br />
            Kampung Budaya
          </h2>
          <p className="font-inter font-light text-sm text-white/65 mt-4">
            Sunday 6.00 am - 9.00 am
          </p>
          <div className="mt-8">
            <BracketButton variant="light">Order Now</BracketButton>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
