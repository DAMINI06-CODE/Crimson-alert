"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/firebase/client";

export function FirebaseAnalyticsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // This is to initialize analytics. Even if not used directly,
    // it needs to be called to start tracking events.
    analytics.then(instance => {
      if(instance) {
        console.log("Firebase Analytics initialized");
      }
    });
  }, []);

  return <>{children}</>;
}
