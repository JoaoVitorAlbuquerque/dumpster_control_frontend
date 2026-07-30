import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavigateLink } from "./NavigateLink";
import type { NavItem } from "../../app/config/navigation";

interface MobileMenuProps {
  signedIn: boolean;
  navItems: NavItem[];
}

export function MobileMenu({ signedIn, navItems }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = (e: React.MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {open && (
        <div className="fixed inset-0 z-40" onClick={handleOutsideClick}>
          <div
            ref={menuRef}
            className="absolute top-16 left-0 w-full bg-white shadow-lg flex flex-col p-4 gap-3 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map((item) => (
              <NavigateLink
                key={item.to}
                linkTo={item.to}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavigateLink>
            ))}

            {!signedIn && (
              <NavigateLink linkTo="/login" onClick={() => setOpen(false)}>
                Log-in
              </NavigateLink>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
