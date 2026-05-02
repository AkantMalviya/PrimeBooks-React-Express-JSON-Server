import { useEffect } from "react";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} - PrimeBooks`;
  }, [title]);

  return null;
};
