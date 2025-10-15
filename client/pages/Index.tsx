import SectionGrid from "@/components/shop/SectionGrid";
import { bestSellers, newArrivals } from "@/data/gallery";

export default function Index() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_-10%_-10%,hsl(var(--primary)/0.08),transparent_60%),radial-gradient(35rem_25rem_at_110%_-20%,hsl(var(--accent-foreground)/0.06),transparent_60%),linear-gradient(to_bottom_right,hsl(var(--background)),hsl(var(--background)))]" />

      {/* Top pledge banner (matches screenshot hero-cta) */}
      <section className="container grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-14">
        <div className="rounded-2xl border border-border/60 bg-secondary/50 p-6">
          <h3 className="font-display text-2xl">Because shipping creates emissions.</h3>
          <p className="mt-2 text-foreground/80">We offset carbon with responsible packaging and optimized logistics. Choosing Mettle Fairy means caring for the planet.</p>
          <a href="#" className="pointer-events-none mt-4 inline-flex w-fit items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">See Our Forest</a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-4">
          <img src={newArrivals[14].image} alt={newArrivals[14].alt} className="aspect-[16/9] w-full rounded-xl object-cover" loading="lazy" />
        </div>
      </section>

      {/* Product grid section */}
      <SectionGrid
        title="Meet the Evergreen Collection"
        subtitle="Always available. Always wonderful."
        tags={[
          "No Palm Oil",
          "No Phthalates",
          "No Parabens",
          "No Animal Testing",
          "Vegan Friendly",
          "Sourced Sustainably",
          "Made in India",
        ]}
        products={bestSellers}
        ratio={1}
        contain
      />

      {/* Two-column: copy on left, steps on right (How it works layout) */}
      <section className="container grid items-start gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Silky smooth, botanically rich suds</h2>
          <p className="mt-3 text-foreground/80">New arrivals crafted to be kind to skin and planet. Thoughtful sourcing, minimal plastic, recyclable packaging.</p>
          <div className="mt-6">
            <a href="#" className="pointer-events-none inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold">Learn more</a>
          </div>
        </div>
        <div>
          <h3 className="font-display text-2xl">How it works</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-1">
            <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
              <div className="text-sm font-semibold text-primary">Capture</div>
              <p className="mt-2 text-foreground/80">Each batch begins with the best of nature — cold‑process techniques protect delicate botanicals and lock in skincare benefits.</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
              <div className="text-sm font-semibold text-primary">Convert</div>
              <p className="mt-2 text-foreground/80">Oils, butters and actives are carefully balanced to create creamy lather, long‑lasting bars and naturally beautiful aromas.</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
              <div className="text-sm font-semibold text-primary">Clean</div>
              <p className="mt-2 text-foreground/80">Soaps cure slowly to become extra‑gentle and effective — leaving skin clean, soft and comfortable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Starter kit feature (image left, text right) */}
      <section className="container grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6">
          <img src={bestSellers[0].image} alt={bestSellers[0].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
        </div>
        <div>
          <h3 className="font-display text-3xl md:text-4xl">Get the Starter Kit</h3>
          <p className="mt-3 text-foreground/80">A curated set of our customer‑favourite soaps to begin your natural routine.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/products" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Shop starter kit</a>
            <a href="/our-story" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold">Why natural?</a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container py-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Read Our Reviews</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {["Skin feels amazing","My go‑to soaps","Beautifully packaged"].map((headline, i) => (
            <div key={i} className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s}>★</span>
                ))}
              </div>
              <div className="mt-2 text-sm font-semibold">{headline}</div>
              <p className="mt-2 text-sm text-foreground/80">Gentle, effective and smells wonderful. I love that it’s eco‑friendly and supports a conscious community.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category image mosaic with overlay buttons */}
      <section className="container grid gap-4 py-8 md:grid-cols-3 md:py-12">
        <div className="md:row-span-2 overflow-hidden rounded-2xl border border-border/60">
          <img src={newArrivals[10].image} alt={newArrivals[10].alt} className="h-full w-full object-cover" loading="lazy" />
          <div className="p-3">
            <a href="/products" className="inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Shop Haircare</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60">
          <img src={newArrivals[11].image} alt={newArrivals[11].alt} className="h-full w-full object-cover" loading="lazy" />
          <div className="p-3">
            <a href="/products" className="inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Shop Bar Soaps</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60">
          <img src={newArrivals[12].image} alt={newArrivals[12].alt} className="h-full w-full object-cover" loading="lazy" />
          <div className="p-3">
            <a href="/products" className="inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Shop Shaving</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60">
          <img src={newArrivals[13].image} alt={newArrivals[13].alt} className="h-full w-full object-cover" loading="lazy" />
          <div className="p-3">
            <a href="/products" className="inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Shop Skincare</a>
          </div>
        </div>
      </section>

      {/* Bottom pledge banner (mirrors screenshot footer-cta) */}
      <section className="container grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="rounded-2xl border border-border/60 bg-secondary/50 p-6">
          <h3 className="font-display text-2xl">Because shipping creates emissions.</h3>
          <p className="mt-2 text-foreground/80">We offset carbon with responsible packaging and optimized logistics. Choosing Mettle Fairy means caring for the planet.</p>
          <a href="#" className="pointer-events-none mt-4 inline-flex w-fit items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">See Our Forest</a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-4">
          <img src={newArrivals[14].image} alt={newArrivals[14].alt} className="aspect-[16/9] w-full rounded-xl object-cover" loading="lazy" />
        </div>
      </section>
    </div>
  );
}
