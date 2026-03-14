import { useState, useCallback } from "react";
import type { MenuKey } from "@/types/menu";

export function useActiveSection(initial: MenuKey = "inicio") {
  const [activeSection, setActiveSection] = useState<MenuKey>(initial);

  const navigate = useCallback((key: MenuKey) => {
    setActiveSection(key);
  }, []);

  return { activeSection, navigate };
}
