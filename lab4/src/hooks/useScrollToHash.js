import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router не прокручує до якоря при прямому відкритті адреси, тому робимо це самі.
export default function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) el.scrollIntoView({ block: "start" });
  }, [hash]);
}
