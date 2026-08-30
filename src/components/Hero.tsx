import { motion } from "motion/react";
import { BracketButton } from "./ui/BracketButton";
import { images } from "../lib/images";

const heroWords = ["Wingko", "Muria.", "by", "Dapur Ibuk."];

export function Hero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden flex items-end">
      <img
        src={images.hero}
        alt="Artisan bakers shaping dough at a wooden table"
        className="absolute inset-0 object-cover object-center w-full h-full"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(40, 28, 16, 0.10) 0%, rgba(40, 28, 16, 0.58) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full pb-12 md:pb-16">
        <motion.p
          className="font-inter font-normal text-[0.68rem] tracking-[0.28em] text-white/55 uppercase mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1], delay: 0 }}
        >
          OPEN PREORDER H-1
        </motion.p>

        <h1 className="font-playfair italic font-normal text-[clamp(2.8rem,5.5vw,5.2rem)] text-white leading-[1.05]">
          {heroWords.map((word, index) => (
            <motion.span
              key={word}
              className="inline-block mr-[0.25em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                ease: [0.25, 0.1, 0.25, 1],
                delay: index * 0.12,
              }}
            >
              {word}
              {index === 1 && <br />}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="font-inter font-light text-[0.9rem] text-white/70 mt-4 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1], delay: 0.6 }}
        >
          Baked by hand. Served with care.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1], delay: 0.72 }}
        >
          <BracketButton variant="light"> View Menu </BracketButton>
          <BracketButton variant="light"> Order Online </BracketButton>
        </motion.div>
      </div>
    </section>
  );
}
