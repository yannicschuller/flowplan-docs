"use client";
import { useEffect } from "react";

// Links from the time when every release stood on "All releases"
// (/whats-new#v0-9-0) lead on to the release on its month's page. Without
// JavaScript they end at the link to it, which has the same id.
export function ReleaseRedirect() {
  useEffect(() => {
    const follow = () => {
      const link = document.getElementById(location.hash.slice(1));
      if (link instanceof HTMLAnchorElement && "release" in link.dataset) location.replace(link.href);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  return null;
}
