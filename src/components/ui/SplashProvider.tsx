
"use client";

import { useCallback, useEffect, useState } from "react";
import SplashScreen from "./SplashScreen";

export default function SplashProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSplash, setShowSplash] = useState(false);
  const [ready, setReady] = useState(false);

  const completeSplash = useCallback(() => {
    setShowSplash(false);
    sessionStorage.setItem("portfolio-visited", "true");
  }, []);

  useEffect(() => {
    const visited = sessionStorage.getItem("portfolio-visited");

    if (!visited) {
      setShowSplash(true);
    }

    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#090612]" />
    );
  }

  return (
    <>
      {children}

      {showSplash && (
        <SplashScreen onComplete={completeSplash} />
      )}
    </>
  );
}
