import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

function HeroBanner() {
  return (
    <section className="container mx-auto px-4 py-32">
      <article className="border border-border rounded-md p-4 mx-auto max-w-4xl flex flex-col items-center justify-center text-center gap-4">
        <h1 className="text-6xl font-bold tracking-tight">
          A better way to buy and sell your collectible products
        </h1>
        <p className="text-lg text-muted-foreground mb-6">
          Buy and sell your collectible products with ease and confidence.
        </p>

        <div className="flex flex-col items-center justify-center gap-2">
          <Link href="/register">
            <Button className="h-12 flex items-center justify-center bg-primary-gradient hover:bg-primary-gradient-hover text-white p-4 rounded-md font-semibold">
              <span className="text-lg font-semibold">Start for free</span>
              <ChevronRight className="w-4 h-4 animate-pulse" />
            </Button>
          </Link>

          <p className="text-xs text-muted-foreground">
            Free forever. No credit card required.
          </p>
        </div>
      </article>
    </section>
  );
}

export default HeroBanner;
