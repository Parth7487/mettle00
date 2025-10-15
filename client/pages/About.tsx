import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="space-y-12">
      <section className="container grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">Our Story</h1>
          <p className="mt-3 text-foreground/80">At the heart of Mettle Fairy Soap House lies a simple yet profound belief: true beauty comes from within, and it’s nurtured by nature itself. We craft high‑quality, handmade cosmetics with deep respect for your skin and the environment.</p>
          <p className="mt-3 text-foreground/80">We carefully select organic and natural ingredients. While nature may take time, the results are transformative—working in harmony with your skin for lasting, healthy beauty.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/products" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Browse products</Link>
            <Link to="/contact" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold">Contact us</Link>
          </div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-secondary/40 p-6">
          <ul className="grid gap-3 text-sm">
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Eco‑friendly packaging</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Minimal plastic usage</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Supporting waste collectors</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Refill & reuse initiatives</li>
          </ul>
        </div>
      </section>

      <section className="container grid gap-6 pb-6 md:grid-cols-2 md:gap-8">
        <article className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">From the Founder</div>
          <h3 className="mt-1 font-display text-2xl">Dear Mettle Fairies</h3>
          <div className="mt-4 space-y-4 text-foreground/80">
            <p>The word ‘Mettle’ means the ability to cope with difficulties, hurdles, and spirit; hence, the name “Mettle Fairy” comes with the expectation that we overcome challenges together while building a community of real Mettle Fairies.</p>
            <p>Soap‑making began as a curiosity and grew into a craft grounded in chemistry, care and respect for artisans worldwide. Quality products require quality ingredients and we refuse to compromise—your skin deserves pampering.</p>
            <p>Our goal is to create a Mettle Fairy village with empowered women, dedicating a portion of profits to uplift women and children.</p>
            <div className="mt-4 text-sm font-semibold">LEEMA ROSE — Founder</div>
          </div>
        </article>
        <article className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">Message from the Director</div>
          <h3 className="mt-1 font-display text-2xl">Every heart receives what it seeks</h3>
          <div className="mt-4 space-y-4 text-foreground/80">
            <p>After experiencing visible changes with our pure products, I joined hands with Mettle Fairy. Seeing many happy faces fuels our mission.</p>
            <p>We contribute to our community by sharing a portion of profits and building trust through responsible craftsmanship.</p>
            <div className="mt-4 text-sm font-semibold">RUKSANA K ZUBAIR — Director</div>
          </div>
        </article>
      </section>

      <section className="container pb-16">
        <div className="rounded-3xl border border-border/60 bg-card/60 p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl">B3 — Break Barriers Beautifully</h2>
          <p className="mt-3 max-w-3xl text-foreground/80">You are entitled to the privacy of grooming yourself. Self‑love is essential. Enhance your beauty with natural, environmentally friendly ingredients for results that last.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/b3" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Join the movement</Link>
            <Link to="/contact" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold">Work with us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
