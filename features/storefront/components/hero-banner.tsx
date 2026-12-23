import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

function HeroBanner() {
  return (
    <section className="container mx-auto px-4 py-32">
      <article className="border-border mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 rounded-md border p-4 text-center">
        <h1 className="text-6xl font-bold tracking-tight">
          A better way to buy and sell your collectible products
        </h1>
        <p className="text-muted-foreground mb-6 text-lg">
          Buy and sell your collectible products with ease and confidence.
        </p>

        <div className="flex flex-col items-center justify-center gap-2">
          <Link href="/register">
            <Button className="bg-primary-gradient hover:bg-primary-gradient-hover flex h-12 items-center justify-center rounded-md p-4 font-semibold text-white">
              <span className="text-lg font-semibold">Start for free</span>
              <ChevronRight className="h-4 w-4 animate-pulse" />
            </Button>
          </Link>

          <p className="text-muted-foreground text-xs">
            Free forever. No credit card required.
          </p>
        </div>
      </article>
    </section>
  );
}

export default HeroBanner;
