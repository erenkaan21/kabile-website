import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type MiniRestoranCardProps = {
  href: string;
  children: React.ReactNode;
};

export default function MiniRestoranCard({ href, children }: MiniRestoranCardProps) {
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (hovered) {
      let start = Date.now();
      timerRef.current = setInterval(() => {
        const elapsed = Date.now() - start;
        setProgress(Math.min(elapsed / 3000, 1));
        if (elapsed >= 3000) {
          clearInterval(timerRef.current!);
          router.push(href);
        }
      }, 16);
    } else {
      setProgress(0);
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hovered, href, router]);

  // Progress ring (SVG)
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div
      className="relative group bg-white/90 rounded-2xl shadow-lg border border-orange-200 p-4 cursor-pointer transition-transform hover:scale-105 flex flex-col items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      role="button"
      aria-label="Restoran kartı"
    >
      {/* Progress ring */}
      <svg
        className="absolute top-3 right-3"
        width={42}
        height={42}
        style={{ pointerEvents: "none" }}
      >
        <circle
          cx={21}
          cy={21}
          r={radius}
          stroke="#f59e42"
          strokeWidth={4}
          fill="none"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            transition: hovered ? "stroke-dashoffset 0.1s linear" : "none",
          }}
        />
        <circle
          cx={21}
          cy={21}
          r={radius}
          stroke="#ffe5b4"
          strokeWidth={4}
          fill="none"
          opacity={0.2}
        />
      </svg>
      {/* Kart içeriği */}
      {children}
    </div>
  );
} 