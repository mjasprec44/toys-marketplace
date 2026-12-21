import { Store } from "lucide-react";
import { MainNavigationMenu } from "./navigation";

function Header() {
  return (
    <header className="w-full flex items-center min-h-14">
      <div className="container mx-auto max-w-4xl flex flex-row justify-between items-center">
        <div className="flex flex-row items-center gap-2">
          <Store className="text-primary animate-bounce" />
          <h3 className="font-bold text-md tracking-widest text-primary">
            Toys Marketplace
          </h3>
        </div>
        <MainNavigationMenu />
      </div>
    </header>
  );
}

export default Header;
