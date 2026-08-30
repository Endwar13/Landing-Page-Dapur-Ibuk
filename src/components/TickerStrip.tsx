const tickerText =
  "WINGKO · SOSIS SOLO · TRADITIONAL FOOD · HOMEMADE · CAKES · DESERT · PREORDER · KLAPERTART ";

export function TickerStrip() {
  return (
    <section className="bg-[hsl(var(--muted))] border-y border-[hsl(var(--border))] py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        <span className="font-inter font-light text-[0.7rem] tracking-[0.3em] text-[hsl(var(--accent))] uppercase shrink-0">
          {tickerText}
        </span>
        <span className="font-inter font-light text-[0.7rem] tracking-[0.3em] text-[hsl(var(--accent))] uppercase shrink-0">
          {tickerText}
        </span>
      </div>
    </section>
  );
}
