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
  /** Fit the whole animation, pauses included, into the picked duration. */
  fitDuration?: boolean;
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
    if (Math.random() < 0.7) {
      delay += 90 + Math.random() * 260;
    }
  } else if (Math.random() < 0.12) {
    delay += 70 + Math.random() * 200;
  } else if (Math.random() < 0.04) {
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
  fitDuration = false,
  onceVisible = true,
  style,
  onComplete,
}: TypeInProps) {
  const parts: TypeInSegment[] =
    segments ?? (text != null ? [{ text }] : [{ text: "" }]);
  const full = parts.map((part) => part.text).join("");

  const ref = useRef<HTMLElement | null>(null);
  // Full string on the server / first paint so crawlers see the H1 copy.
  const [visible, setVisible] = useState(!onceVisible);
  const [count, setCount] = useState(full.length);
  const [readyToAnimate, setReadyToAnimate] = useState(false);
  const reduceMotion = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion.current) {
      setVisible(true);
      setCount(full.length);
      setReadyToAnimate(false);
      return;
    }
    setReadyToAnimate(true);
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
    if (reduceMotion.current || !readyToAnimate) return;
    if (!visible || full.length === 0) return;

    let index = 0;
    let timer = 0;
    let cancelled = false;
    const targetMs = pickDuration(minDuration, maxDuration) * 1000;
    const baseMs = (targetMs * 0.78) / full.length;
    const delays = Array.from({ length: full.length - 1 }, (_, i) =>
      delayForChar(full[i], baseMs),
    );
    if (fitDuration) {
      const total = delays.reduce((sum, delay) => sum + delay, 0);
      const scale = total > 0 ? targetMs / total : 1;
      for (let i = 0; i < delays.length; i++) delays[i] *= scale;
    }

    // Defer the zeroing so the effect body does not sync-set during commit.
    timer = window.setTimeout(() => {
      if (cancelled) return;
      setCount(0);

      const step = () => {
        if (cancelled) return;
        index += 1;
        setCount(index);
        if (index >= full.length) return;
        timer = window.setTimeout(step, delays[index - 1]);
      };

      timer = window.setTimeout(step, baseMs * (0.4 + Math.random() * 0.4));
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [full, visible, minDuration, maxDuration, fitDuration, readyToAnimate]);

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
      data-typing={readyToAnimate && count < full.length ? "true" : "false"}
    >
      <span className="type-in-live">
        {renderTyped(parts, count)}
        <span className="type-in-caret" aria-hidden="true" />
      </span>
    </Tag>
  );
}
