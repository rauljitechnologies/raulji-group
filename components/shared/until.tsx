"use client";

import { useEffect, useState } from "react";

/**
 * Shows its children until a moment, then `after`, without a new build. Pages
 * here are static, so the server cannot know that an offer has ended.
 */
export function Until({
  ends,
  children,
  after = null,
}: {
  ends?: string;
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (!ends) return;
    const check = () => setOver(Date.now() >= Date.parse(ends));
    check();
    // Once a minute is enough for a page left open across midnight.
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, [ends]);

  return <>{over ? after : children}</>;
}
