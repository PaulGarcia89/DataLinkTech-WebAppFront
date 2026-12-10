"use client";

import { useEffect, useRef, useState } from "react";

type AnimationVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale-up"
  | "scale-down"
  | "flip-up"
  | "slide-up"
  | "slide-down"
  | "none";

type StaggerDirection = "forward" | "backward" | "center";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "footer" | "main" | "aside";
  variant?: AnimationVariant;
  stagger?: number;
  staggerDirection?: StaggerDirection;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * Revela su contenido al entrar en pantalla con múltiples variantes de animación.
 * Sin JavaScript o con movimiento reducido el contenido permanece visible.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  variant = "fade-up",
  stagger = 0,
  staggerDirection = "forward",
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;

    // Lo que ya está en pantalla al cargar no se oculta: evita parpadeos.
    const box = node.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.92) return;

    setShown(false);
    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) {
            observerRef.current?.disconnect();
          }
        } else if (!once) {
          setShown(false);
        }
      },
      { threshold, rootMargin },
    );
    observerRef.current.observe(node);
    return () => observerRef.current?.disconnect();
  }, [threshold, rootMargin, once]);

  const animationClass = variant !== "none" ? `reveal reveal--${variant}` : "";
  const staggerStyle = stagger > 0 ? { transitionDelay: `${delay + stagger}ms` } : delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={ref}
      className={`${animationClass} ${className}`.trim()}
      data-shown={shown ? "true" : "false"}
      data-variant={variant}
      style={staggerStyle}
    >
      {children}
    </Tag>
  );
}
