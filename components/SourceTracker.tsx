"use client";

import { useEffect } from "react";

/** Records visits from tagged links such as /?source=newsletter. */
export function SourceTracker() {
  useEffect(() => {
    const source = new URLSearchParams(window.location.search).get("source");
    if (!source) return;
    fetch("/api/track-pagevisit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source }),
      keepalive: true,
    }).catch(() => {
      // Tracking must never affect the visitor.
    });
  }, []);
  return null;
}
