import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — Strategic Assurance Platform` : "Strategic Assurance Platform";
  }, [title]);
}
