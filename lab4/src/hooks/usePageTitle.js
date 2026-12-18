import { useEffect } from "react";

// Ставить заголовок вкладки для поточної сторінки (статичний <title> лишається в index.html).
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
