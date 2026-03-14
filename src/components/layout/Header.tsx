import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoSrc from "@/assets/logo-provietti.png";
import { HamburgerMenu } from "@/components/navigation/HamburgerMenu";
import type { MenuKey } from "@/types/menu";

interface HeaderProps {
  activeSection: MenuKey;
  onNavigate: (key: MenuKey) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (key: MenuKey) => {
    onNavigate(key);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel shadow-soft">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6">
        {/* Logo */}
        <button
          onClick={() => handleNavigate("inicio")}
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          aria-label="Ir para início"
        >
          <div className="h-10 w-10 md:h-20 md:w-20">
            <img src={logoSrc} alt="Provietti Odontologia" className="h-full w-full object-contain" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-base font-semibold tracking-tight text-foreground md:text-lg">
              Provietti
            </span>
            <span className="block text-[11px] font-body tracking-wide text-muted-foreground md:text-xs">
              Odontologia
            </span>
          </div>
        </button>

        {/* Hamburger */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5 text-foreground" /> : <Menu className="h-5 w-5 text-foreground" />}
          </button>

          <HamburgerMenu
            open={menuOpen}
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onClose={() => setMenuOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
