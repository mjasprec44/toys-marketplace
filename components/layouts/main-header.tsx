import { Store } from "lucide-react";
import Link from "next/link";

import { PUBLIC_ROUTES } from "@/lib/routes";

import { MainNavigationMenu } from "./main-navigation";

function Header() {
  return (
    <header className="flex min-h-14 w-full items-center">
      <div className="container mx-auto flex max-w-7xl flex-row items-center justify-between">
        <Link
          href={PUBLIC_ROUTES.HOME}
          className="flex flex-row items-center gap-2"
        >
          <Store className="text-primary animate-bounce" />
          <h3 className="text-md text-primary font-bold tracking-widest">
            Toys Marketplace
          </h3>
        </Link>
        <MainNavigationMenu />
      </div>
    </header>
  );
}

export default Header;
