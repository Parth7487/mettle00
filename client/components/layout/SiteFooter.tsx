import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/80">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F46cf4ce12dae43329161c71cc0b48b30?format=webp&width=800"
              alt="Mettle Fairy logo"
              className="h-16 w-auto object-contain md:h-20"
            />
            <div className="mt-2 font-display text-2xl font-semibold">Mettle Fairy</div>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              100% Natural, Sustainable, Non‑Toxic & Organic. Crafted with love, for skin that glows and a planet that grows.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:col-span-2 md:justify-items-end">
            <div>
              <div className="mb-2 text-sm font-semibold">Explore</div>
              <ul className="space-y-1 text-sm text-foreground/70">
                <li><Link to="/our-story" className="hover:text-foreground">Our Story</Link></li>
                <li><Link to="/sustainability" className="hover:text-foreground">Sustainability</Link></li>
                <li><Link to="/b3" className="hover:text-foreground">B3 Movement</Link></li>
                <li><Link to="/products" className="hover:text-foreground">Products</Link></li>
              </ul>
            </div>
            <div>
              <div className="mb-2 text-sm font-semibold">Contact</div>
              <ul className="space-y-1 text-sm text-foreground/70">
                <li><Link to="/contact" className="hover:text-foreground">Get in touch</Link></li>
                <li><a href="#" className="pointer-events-none opacity-60">Instagram</a></li>
                <li><a href="#" className="pointer-events-none opacity-60">Facebook</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Mettle Fairy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
