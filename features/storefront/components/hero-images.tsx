import Image from "next/image";
import Link from "next/link";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const features = [
  {
    id: "discover",
    label: "Discover & Shop",
    title: "Find your next favorite collectible.",
    description:
      "Explore a marketplace filled with toys, action figures, anime collectibles, and unique finds from different sellers.",
    image: "/images/storefront/features/discover.jpeg",
    alt: "Toy marketplace product catalog",
    audience: "For buyers",
    cta: "Explore marketplace",
    href: "/products",
  },
  {
    id: "sell",
    label: "Sell & Manage",
    title: "Turn your collection into a business.",
    description:
      "Create listings, manage your products, and reach buyers who share your passion for toys.",
    image: "/images/storefront/features/seller-dashboard.jpeg",
    alt: "Seller inventory dashboard",
    audience: "For sellers and stores",
    cta: "Start selling",
    href: "/register",
  },
  {
    id: "collect",
    label: "Connect & Collect",
    title: "A community built around collecting.",
    description:
      "Discover unique products, explore different collections, and find sellers offering the things you love.",
    image: "/images/storefront/features/collectors.jpeg",
    alt: "Toy collector display",
    audience: "For collectors",
    cta: "Discover collections",
    href: "/products",
  },
  {
    id: "trade",
    label: "Trade with Confidence",
    title: "A better way to buy and sell.",
    description:
      "Make informed purchasing decisions with clear listings, seller information, and transparent product details.",
    image: "/images/storefront/features/marketplace.jpeg",
    alt: "Packaged collectible toys",
    audience: "For everyone",
    cta: "Learn more",
    href: "/about",
  },
];

function HeroImages() {
  return (
    <section className="py-20 md:py-28">
      <div className="w-full max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-primary text-sm font-semibold">
            PLATFORM FEATURES
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Your world of toys, all in one place.
          </h2>

          <p className="text-muted-foreground mt-4">
            Discover, shop, sell, and connect with a community of toy
            enthusiasts.
          </p>
        </div>

        <Tabs defaultValue="discover" className="w-full">
          {/* Tabs navigation */}
          <TabsList className="mx-auto mb-10 flex h-auto w-fit flex-wrap justify-center gap-2 bg-transparent">
            {features.map((feature) => (
              <TabsTrigger
                key={feature.id}
                value={feature.id}
                className="border-border text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground hover:bg-accent hover:text-accent-foreground rounded-full border bg-transparent px-5 py-2.5 transition-all"
              >
                {feature.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tab content */}
          {features.map((feature) => (
            <TabsContent
              key={feature.id}
              value={feature.id}
              className="mt-0 w-full"
            >
              <div className="bg-card grid min-h-[420px] w-full grid-cols-1 items-center gap-10 rounded-2xl border p-6 md:grid-cols-2 md:p-10">
                {/* Text content */}
                <div className="space-y-5">
                  <span className="text-primary text-sm font-semibold">
                    {feature.audience}
                  </span>

                  <h3 className="text-3xl font-bold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  <Link
                    href={feature.href}
                    className="bg-primary-gradient inline-flex items-center rounded-md px-5 py-3 font-medium text-white transition-opacity hover:opacity-90"
                  >
                    {feature.cta}
                    <span className="ml-2">→</span>
                  </Link>
                </div>

                {/* Feature image */}
                <div className="bg-muted relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

export default HeroImages;
