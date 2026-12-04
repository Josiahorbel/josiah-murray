"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

export type TypeInSegment = {
  text: string;
  className?: string;
};

type TypeInProps = {
  text?: string;
  /** Optional styled chunks, typed in order as one string. */
  segments?: TypeInSegment[];
  as?: ElementType;
  className?: string;
  /** Seconds. Random base duration is picked inside this range. Default 0.9-2.4 */
  minDuration?: number;
  maxDuration?: number;
  /** Wait until in view before typing. Default true. */
  onceVisible?: boolean;
  style?: CSSProperties;
  /** Fires once when the full string has finished typing. */
  onComplete?: () => void;
};

function pickDuration(min: number, max: number) {
  const lo = Math.min(min, max);
  const hi = Math.min(2.4, Math.max(min, max));
  return lo + Math.random() * (hi - lo);
}

function isPauseChar(char: string) {
  return /[\s.,;:!?—–\-/·]/.test(char);
}

/** Per-character delay with jitter and occasional authentic hesitations. */
function delayForChar(char: string, baseMs: number) {
  let delay = baseMs * (0.55 + Math.random() * 0.9);

  if (isPauseChar(char)) {
    // Often linger on spaces / punctuation like a real typist
    if (Math.random() < 0.7) {
      delay += 90 + Math.random() * 260;
    }
  } else if (Math.random() < 0.12) {
    // Occasional mid-word stumble
    delay += 70 + Math.random() * 200;
  } else if (Math.random() < 0.04) {
    // Rare longer think
    delay += 140 + Math.random() * 280;
  }

  return delay;
}

function renderTyped(segments: TypeInSegment[], count: number): ReactNode {
  let remaining = count;
  const nodes: ReactNode[] = [];

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    if (remaining <= 0) break;
    const take = Math.min(segment.text.length, remaining);
    const slice = segment.text.slice(0, take);
    remaining -= take;
    nodes.push(
      segment.className ? (
        <span key={i} className={segment.className}>
          {slice}
        </span>
      ) : (
        <span key={i}>{slice}</span>
      ),
    );
  }

  return nodes;
}

export function TypeIn({
  text,
  segments,
  as: Tag = "span",
  className,
  minDuration = 0.9,
  maxDuration = 2.4,
  onceVisible = true,
  style,
  onComplete,
}: TypeInProps) {
  const parts: TypeInSegment[] =
    segments ?? (text != null ? [{ text }] : [{ text: "" }]);
  const full = parts.map((part) => part.text).join("");

  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(!onceVisible);
  const [count, setCount] = useState(0);
  const reduceMotion = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion.current) {
      setVisible(true);
      setCount(full.length);
    }
  }, [full]);

  useEffect(() => {
    if (!onceVisible || reduceMotion.current) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onceVisible, full]);

  useEffect(() => {
    completedRef.current = false;
    if (reduceMotion.current) {
      setCount(full.length);
      return;
    }
    setCount(0);
    if (!visible || full.length === 0) return;

    const targetMs = pickDuration(minDuration, maxDuration) * 1000;
    // Leave ~22% of the budget for natural pauses so total stays near the pick
    const baseMs = (targetMs * 0.78) / full.length;

    let index = 0;
    let timer = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      index += 1;
      setCount(index);
      if (index >= full.length) return;
      // Hesitate after the character we just typed (spaces, punctuation, letters)
      timer = window.setTimeout(
        step,
        delayForChar(full[index - 1] ?? " ", baseMs),
      );
    };

    timer = window.setTimeout(step, baseMs * (0.4 + Math.random() * 0.4));

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [full, visible, minDuration, maxDuration]);

  useEffect(() => {
    if (completedRef.current) return;
    if (!visible || full.length === 0 || count < full.length) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, [count, full.length, visible]);

  return (
    <Tag
      ref={ref}
      className={`type-in${className ? ` ${className}` : ""}`}
      style={style}
      data-typing={count < full.length ? "true" : "false"}
    >
      <span className="type-in-live" aria-hidden="true">
        {renderTyped(parts, count)}
        <span className="type-in-caret" />
      </span>
      <span className="sr-only">{full}</span>
    </Tag>
  );
}
