"use client";

import { useEffect, useRef, useState } from "react";

type Props = { value: string };

function parseNumeric(input: string): { prefix: string; number: number; suffix: string; locale: string } | null {
  const match = input.match(/^(.*?)([\d.,]+)(.*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  const usesDotThousands = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(raw);
  const cleaned = usesDotThousands ? raw.replace(/\./g, "").replace(",", ".") : raw.replace(/,/g, "");
  const number = parseFloat(cleaned);
  if (Number.isNaN(number)) return null;
  return { prefix, number, suffix, locale: usesDotThousands ? "tr-TR" : "en-US" };
}

function formatNumber(n: number, locale: string, original: string): string {
  if (original.includes(".") || original.includes(",")) {
    return Math.round(n).toLocaleString(locale);
  }
  return Math.round(n).toString();
}

export function AnimatedCounter({ value }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const frameIds = new Set<number>();
    const scheduleDisplay = (next: string) => {
      const frameId = requestAnimationFrame(() => {
        frameIds.delete(frameId);
        setDisplay(next);
      });
      frameIds.add(frameId);
    };
    const parsed = parseNumeric(value);
    if (!parsed) {
      scheduleDisplay(value);
      return () => {
        frameIds.forEach((frameId) => cancelAnimationFrame(frameId));
      };
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      scheduleDisplay(value);
      return () => {
        frameIds.forEach((frameId) => cancelAnimationFrame(frameId));
      };
    }

    scheduleDisplay(`${parsed.prefix}0${parsed.suffix}`);

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const duration = 1400;
      const startTime = performance.now();
      const originalNumberStr = value.match(/[\d.,]+/)?.[0] ?? "";
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = parsed.number * eased;
        setDisplay(`${parsed.prefix}${formatNumber(current, parsed.locale, originalNumberStr)}${parsed.suffix}`);
        if (t < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      };
      requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      start();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      frameIds.forEach((frameId) => cancelAnimationFrame(frameId));
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
