/*
 * DESIGN: Industrial Precision
 * Resets scroll position to the top whenever the route changes,
 * so navigating to a new page always starts at its hero.
 */
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location]);
  return null;
}
