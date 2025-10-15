import SectionGrid from "@/components/shop/SectionGrid";
import { bestSellers, newArrivals } from "@/data/gallery";

export default function Products() {
  const products = [...bestSellers, ...newArrivals];
  return (
    <div className="container py-10 md:py-14">
      <header className="mx-auto mb-6 max-w-3xl text-center">
        <h1 className="font-display text-4xl md:text-5xl">All Collections</h1>
        <p className="mt-2 text-muted-foreground">Explore our complete range of handmade soaps, balms and skincare crafted with natural, sustainable ingredients.</p>
      </header>
      <SectionGrid title="Shop everything" products={products} centerTitle={false} ratio={1} contain />
    </div>
  );
}
