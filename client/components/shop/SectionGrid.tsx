import ProductCard from "./ProductCard";
import type { Product } from "@/data/gallery";

export default function SectionGrid({
  title,
  subtitle,
  tags,
  products,
  badge,
  centerTitle = true,
  ratio,
  contain,
}: {
  title: string;
  subtitle?: string;
  tags?: string[];
  products: Product[];
  badge?: string;
  centerTitle?: boolean;
  ratio?: number;
  contain?: boolean;
}) {
  return (
    <section className="container py-12 md:py-16">
      <div className={centerTitle ? "text-center" : undefined}>
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        {subtitle && (
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="mt-3 text-xs text-foreground/70">
            {tags.join("  •  ")}
          </div>
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
        {products.map((p, i) => (
          <ProductCard
            key={p.image + i}
            title={p.title}
            image={p.image}
            alt={p.alt}
            badge={badge}
            fromPrice={p.price || "From ₹300"}
            ratio={ratio}
            contain={contain}
          />
        ))}
      </div>
    </section>
  );
}
