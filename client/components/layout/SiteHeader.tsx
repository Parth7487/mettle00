import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/our-story", label: "Our Story" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/b3", label: "B3 Movement" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="group inline-flex items-center gap-0">
          <div className="relative">
            <span className="sr-only">Mettle Fairy</span>
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F46cf4ce12dae43329161c71cc0b48b30?format=webp&width=768"
              alt="Mettle Fairy logo"
              className="h-12 w-auto object-contain md:h-16"
            />
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors hover:text-foreground/80",
                  isActive ? "text-foreground" : "text-foreground/60",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button asChild className="ml-2">
            <Link to="/products">Shop now</Link>
          </Button>
        </nav>

        <div className="md:hidden">
          <Button variant="ghost" size="icon" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </Button>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="container pb-4">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-4 py-2 text-sm",
                      isActive ? "bg-accent text-accent-foreground" : "text-foreground/70 hover:bg-accent hover:text-accent-foreground",
                    )
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Button asChild className="w-full">
                <Link to="/products" onClick={() => setOpen(false)}>
                  Shop now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
