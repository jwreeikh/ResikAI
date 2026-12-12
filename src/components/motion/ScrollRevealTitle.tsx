"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealTitleProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

export default function ScrollRevealTitle({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: ScrollRevealTitleProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".gsap-reveal-word");
      if (!words.length) return;

      gsap.fromTo(
        words,
        {
          yPercent: 115,
          opacity: 0,
          rotateZ: 1.5,
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 0.7,
          delay,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay]);

  const words = text.trim().split(/\s+/);

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
        >
          <span className="gsap-reveal-word inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
