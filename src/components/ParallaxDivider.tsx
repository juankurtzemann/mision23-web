"use client";

import { useEffect, useRef } from "react";

export function ParallaxDivider({
  image,
  alt,
  text,
  height = "50vh",
}: {
  image: string;
  alt: string;
  text?: string;
  height?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = ref.current;
    const img = imgRef.current;
    if (!container || !img) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const progress = (rect.top + rect.height) / (window.innerHeight + rect.height);
      img.style.transform = `translateY(${(progress - 0.5) * -80}px) scale(1.15)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className="relative overflow-hidden" style={{ height }}>
      <img
        ref={imgRef}
        src={image}
        alt={alt}
        className="absolute inset-0 h-[130%] w-full object-cover"
        style={{ willChange: "transform" }}
      />
      <div className="absolute inset-0 bg-asfalto/50" />
      {text && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-heading text-3xl font-900 text-white text-center px-4 sm:text-5xl md:text-6xl text-shadow-hero">
            {text}
          </p>
        </div>
      )}
    </div>
  );
}
