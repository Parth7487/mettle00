import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Placeholder({
  title = "Coming soon",
  description = "This page will be crafted next. Tell us what you want here and we'll build it.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_20rem_at_10%_-10%,hsl(var(--primary)/0.08),transparent_60%),radial-gradient(30rem_18rem_at_90%_120%,hsl(var(--accent-foreground)/0.06),transparent_60%)]" />
      <section className="container py-24">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">{description}</p>
        <div className="mt-8">
          <Button asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
