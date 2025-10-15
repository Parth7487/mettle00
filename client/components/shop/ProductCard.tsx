import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

export default function ProductCard({
  title,
  image,
  alt,
  badge,
  fromPrice,
  ratio = 4 / 3,
  contain = false,
}: {
  title: string;
  image: string;
  alt: string;
  badge?: string;
  fromPrice?: string;
  ratio?: number;
  contain?: boolean;
}) {
  const buildSrcSet = (url: string) => {
    const widths = [320, 480, 640, 800, 1024];
    const parts = url.split("?");
    const base = parts[0];
    const query = parts[1] ? parts[1].replace(/(&|^)width=\d+/g, "").replace(/^&/, "") : "";
    return widths
      .map((w) => `${base}?${query ? query + "&" : ""}width=${w} ${w}w`)
      .join(", ");
  };

  return (
    <article className="group overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition hover:shadow-md">
      <div className="relative">
        <AspectRatio ratio={ratio} className="bg-secondary">
          <img
            src={image}
            srcSet={buildSrcSet(image)}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
            alt={alt}
            loading="lazy"
            className={cn(
              "h-full w-full rounded-t-xl transition-transform duration-300 group-hover:scale-[1.02]",
              contain ? "object-contain p-2" : "object-cover",
            )}
          />
        </AspectRatio>
        {badge && (
          <span className="absolute left-2 top-2 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground shadow">
            {badge}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className={cn("line-clamp-2 text-sm font-semibold leading-snug")}>{title}</h3>
        <div className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">
          {fromPrice || "From ₹300"}
        </div>
      </div>
    </article>
  );
}
