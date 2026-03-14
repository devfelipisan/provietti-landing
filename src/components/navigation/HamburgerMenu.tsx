import { useRef, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { menuItems } from "@/data/menuContent";
import type { MenuKey } from "@/types/menu";

interface HamburgerMenuProps {
  open: boolean;
  activeSection: MenuKey;
  onNavigate: (key: MenuKey) => void;
  onClose: () => void;
}

export function HamburgerMenu({ open, activeSection, onNavigate, onClose }: HamburgerMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [expandedSub, setExpandedSub] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setExpandedSub(false);
    }
  }, [open]);

  if (!open) return null;

  const isActive = (key: MenuKey) => activeSection === key;

  return (
    <nav
      ref={panelRef}
      className="absolute right-0 top-full mt-2 w-56 rounded-lg bg-card shadow-menu animate-slide-down origin-top-right"
      role="navigation"
      aria-label="Menu principal"
    >
      <ul className="py-2">
        {menuItems.map((item) => (
          <li key={item.key}>
            {item.children ? (
              <>
                <button
                  onClick={() => setExpandedSub(!expandedSub)}
                  className={`flex w-full items-center justify-between px-5 py-2.5 text-sm font-body transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                    isActive(item.key) ? "font-semibold text-foreground" : "text-foreground"
                  }`}
                  aria-expanded={expandedSub}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                      expandedSub ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedSub && (
                  <ul className="animate-fade-content">
                    {item.children.map((child) => (
                      <li key={child.key}>
                        <button
                          onClick={() => onNavigate(child.key)}
                          className={`w-full px-8 py-2 text-left text-sm font-body transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                            isActive(child.key) ? "font-semibold text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <button
                onClick={() => onNavigate(item.key)}
                className={`w-full px-5 py-2.5 text-left text-sm font-body transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                  isActive(item.key) ? "font-semibold text-foreground" : "text-foreground"
                }`}
              >
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
