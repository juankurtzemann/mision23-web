"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* 1. PARALLAX — element moves slower/faster than scroll */
export function Parallax({
  children,
  speed = 0.3,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${center * speed}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return <div ref={ref} className={className}>{children}</div>;
}

/* 2. SCALE ON SCROLL — grows as you scroll into view */
export function ScaleOnScroll({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      const scale = 0.85 + progress * 0.15;
      const opacity = Math.max(0, Math.min(1, progress * 2));
      el.style.transform = `scale(${scale})`;
      el.style.opacity = String(opacity);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}

/* 3. ROTATE 3D ON SCROLL — tilts as you scroll past */
export function Rotate3D({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = (rect.top + rect.height / 2) / window.innerHeight;
      const rotateX = (center - 0.5) * 15;
      const rotateY = (center - 0.5) * -5;
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} className={className} style={{ willChange: "transform", transformStyle: "preserve-3d" }}>{children}</div>;
}

/* 4. SLIDE FROM SIDE — slides in from left or right */
export function SlideIn({
  children,
  from = "left",
  className = "",
}: {
  children: ReactNode;
  from?: "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transform = "translateX(0)";
          el.style.opacity = "1";
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    el.style.transform = `translateX(${from === "left" ? "-60px" : "60px"})`;
    el.style.opacity = "0";
    el.style.transition = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease";
    observer.observe(el);
    return () => observer.disconnect();
  }, [from]);

  return <div ref={ref} className={className}>{children}</div>;
}

/* 5. COUNT UP — animates a number from 0 on scroll */
export function CountUp({
  target,
  suffix = "",
  className = "",
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 2000;
          function step(now: number) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el!.textContent = Math.floor(eased * target).toLocaleString("es-AR") + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);

  return <span ref={ref} className={className}>0{suffix}</span>;
}

/* 6. STICKY HORIZONTAL SCROLL — horizontal scroll as you scroll down */
export function HorizontalScroll({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const scroll = scrollRef.current;
    if (!container || !scroll) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollWidth = scroll.scrollWidth - scroll.clientWidth;
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      scroll.scrollLeft = progress * scrollWidth;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={containerRef} className={className} style={{ height: "200vh" }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div ref={scrollRef} className="flex gap-6 overflow-x-hidden px-8 w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

/* 7. TEXT REVEAL — words appear one by one */
export function TextReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll("span");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          words.forEach((word, i) => {
            setTimeout(() => {
              (word as HTMLElement).style.opacity = "1";
              (word as HTMLElement).style.transform = "translateY(0)";
            }, i * 60);
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block mr-[0.3em]"
          style={{
            opacity: 0,
            transform: "translateY(10px)",
            transition: "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
