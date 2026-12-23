import HeroBanner from "@/features/storefront/components/hero-banner";
import HeroImages from "@/features/storefront/components/hero-images";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white">
      <HeroBanner />
      <HeroImages />
    </main>
  );
}
