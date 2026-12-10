"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const getMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerMotion = () => true;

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
  as?: "div" | "section" | "li" | "article" | "header" | "footer" | "main" | "aside" | "ul" | "nav";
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
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, getServerMotion);

  useEffect(() => {
    if (reducedMotion || variant === "none" || !("IntersectionObserver" in window)) return;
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
  }, [threshold, rootMargin, once, reducedMotion, variant]);

  const animationClass = variant !== "none" ? `reveal reveal--${variant}` : "";
  const staggerStyle = stagger > 0 ? { transitionDelay: `${delay + stagger}ms` } : delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={(node: HTMLElement | null) => { ref.current = node; }}
      className={`${animationClass} ${className}`.trim()}
      data-shown={shown || reducedMotion ? "true" : "false"}
      data-variant={variant}
      style={staggerStyle}
    >
      {children}
    </Tag>
  );
}

export function RevealGroup({
  children, as: Tag = "div", className, variant = "fade-up",
  staggerDelay = 80, staggerDirection = "forward", ...attributes
}: Pick<RevealProps, "children" | "as" | "className" | "variant" | "staggerDirection"> & {
  staggerDelay?: number;
  "aria-label"?: string;
}) {
  const items = Children.toArray(children);
  return (
    <Tag className={className} {...attributes}>
      {items.map((child, index) => {
        const order = staggerDirection === "backward" ? items.length - index - 1
          : staggerDirection === "center" ? Math.abs(index - (items.length - 1) / 2) : index;
        if (isValidElement<RevealProps>(child) && child.type === Reveal) {
          return cloneElement(child, { variant: child.props.variant ?? variant, delay: order * staggerDelay });
        }
        return child;
      })}
    </Tag>
  );
}
