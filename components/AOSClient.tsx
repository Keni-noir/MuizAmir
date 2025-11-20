// components/AOSClient.tsx
"use client";
import { useEffect } from "react";
import "aos/dist/aos.css";

export default function AOSClient() {
  useEffect(() => {
    // dynamic import to satisfy SSR/TS
    (async () => {
      const AOS = (await import("aos")).default;
      AOS.init({ duration: 1000, once: true });
    })();
  }, []);
  return null;
}
