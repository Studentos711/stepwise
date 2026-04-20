"use client";

import { useEffect, useState } from "react";

export default function ProgressBar({ value }: { value: number }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setAnimated(value), 80);
    return () => clearTimeout(id);
  }, [value]);

  return (
    <div className="h-2 w-full overflow-hidden rounded bg-violet-100">
      <div
        className="stepwise-gradient h-full transition-all duration-1000"
        style={{ width: `${Math.max(0, Math.min(100, animated))}%` }}
      />
    </div>
  );
}
