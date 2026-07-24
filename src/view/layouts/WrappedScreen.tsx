import { Outlet } from "react-router-dom";
import logo from "../../assets/logo-moreira_sales.png";
import { NavigateLink } from "../components/NavigateLink";
import { UserIcon } from "../components/icons/UserIcon";
import { useAuth } from "../../app/hooks/useAuth";
import { UserMenu } from "../components/UserMenu";
import { MobileMenu } from "../components/MobileMenu";
import {
  authenticatedNavItems,
  publicNavItems,
  getVisibleNavItems,
} from "../../app/config/navigation";

export function WrappedScreen() {
  const { signedIn, role } = useAuth();

  const visibleNavItems = signedIn
    ? getVisibleNavItems(authenticatedNavItems, role)
    : publicNavItems;

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
          <img
            src={logo}
            alt="Logo"
            className="h-10 md:h-18 object-contain select-none"
          />

          <div className="hidden md:flex items-center gap-4">
            {visibleNavItems.map((item) => (
              <NavigateLink
                key={item.to}
                icon={<item.icon />}
                linkTo={item.to}
              >
                {item.label}
              </NavigateLink>
            ))}
          </div>

          <div className="hidden md:flex">
            {!signedIn ? (
              <NavigateLink icon={<UserIcon />} linkTo="/login">
                Log-in
              </NavigateLink>
            ) : (
              <UserMenu />
            )}
          </div>

          <MobileMenu signedIn={signedIn} navItems={visibleNavItems} />
        </div>
      </header>

      <main className="flex-1 px-4 md:px-8 py-4">
        <Outlet />
      </main>

      <footer className="w-full bg-white px-4 py-3 text-center text-sm shadow-2xl">
        Developed by <span className="text-gray-800 font-bold">CodeLand</span> -
        Todos os direitos reservados®
      </footer>
    </div>
  );
}
