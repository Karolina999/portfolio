import { useEffect, useState } from "react";
import { sectionIds, type SectionId } from "@/lib/sections";

/** Returns the section that crosses the middle of the screen. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id as SectionId);
      },
      // Shrinks the observed area to a line halfway down the viewport.
      { rootMargin: "-50% 0px -50% 0px" },
    );

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
