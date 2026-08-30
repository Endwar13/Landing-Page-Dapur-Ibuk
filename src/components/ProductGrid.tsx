import { FadeInView } from "./ui/FadeInView";
import { images } from "../lib/images";

const products = [
  {
    image: images.products.bread,
    alt: "Wingko",
    category: "Dessert ",
    name: "Wingko",
    variants: "Best Seller · Salty · Sweet",
  },
  {
    image: images.products.croissants,
    alt: "Golden croissants on a white ceramic plate",
    category: "Dessert",
    name: "Sosis Solo",
    variants: "Salty · Classic · Perfect",
  },
  {
    image: images.products.pastries,
    alt: "Assorted pastries and tarts on pale linen",
    category: "Dessert",
    name: "Klapertart",
    variants: "Coconut Food · Sweet · Traditional",
  },
];

export function ProductGrid() {
  return (
    <section id="products" className="bg-[hsl(var(--background))] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <FadeInView>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-10 md:mb-14">
            <h2 className="font-playfair italic font-normal text-[clamp(2rem,3.5vw,3.2rem)] text-[hsl(var(--foreground))]">
              Our Traditional Food
            </h2>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <FadeInView key={product.name} delay={index * 0.12}>
              <article>
                <div className="overflow-hidden mb-5 aspect-square w-full">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="object-cover object-center w-full h-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                </div>
                <p className="font-inter font-medium text-[0.6rem] tracking-[0.25em] text-[hsl(var(--accent))] uppercase mb-2">
                  {product.category}
                </p>
                <h3 className="font-playfair italic font-normal text-xl text-[hsl(var(--foreground))]">
                  {product.name}
                </h3>
                <p className="font-inter font-light text-[0.78rem] text-[hsl(var(--accent))] mt-1">
                  {product.variants}
                </p>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
