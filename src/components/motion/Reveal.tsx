import { CSSProperties, ElementType, ReactNode, useEffect, useRef } from "react";

/**
 * Fades and lifts its child into place the first time it enters the viewport,
 * the way every section on cluely.com arrives (20px for text, 40px for cards).
 */
export function Reveal({
  as: Tag = "div",
  y = 20,
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  y?: number;
  delay?: number;
  className?: string;
  children?: ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--reveal-y": `${y}px`, "--reveal-delay": `${delay}ms` } as CSSProperties;
  return (
    <Tag ref={ref} data-reveal="" style={style} className={className} {...rest}>
      {children}
    </Tag>
  );
}
