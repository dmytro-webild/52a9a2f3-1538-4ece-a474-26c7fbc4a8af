import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine, { CardReveal } from "@/components/kit/CardShine";
import { useKitMotion } from "@/components/kit/kitMotion";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: string; label: string };

type MetricsRingCountersProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const parse = (value: string) => {
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return null;
  const raw = match[2].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: match[1], target: Number(raw), suffix: match[3], decimals, grouped: match[2].includes(",") };
};

const Counter = ({ item, index }: { item: Metric; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const arc = useMotionValue(reduce ? 1 : 0);
  const parsed = parse(item.value);

  useEffect(() => {
    if (!inView || reduce) return;
    const duration = kit.slow * 2;
    const delay = (index % 4) * 0.12;
    const arcAnim = animate(arc, 1, { duration, ease: kit.ease, delay });
    if (!parsed || !textRef.current) return () => arcAnim.stop();
    const node = textRef.current;
    const format = (v: number) => {
      const fixed = v.toFixed(parsed.decimals);
      const shown = parsed.grouped ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: parsed.decimals, maximumFractionDigits: parsed.decimals }) : fixed;
      return `${parsed.prefix}${shown}${parsed.suffix}`;
    };
    node.textContent = format(0);
    const countAnim = animate(0, parsed.target, { duration, ease: kit.ease, delay, onUpdate: (v) => (node.textContent = format(v)) });
    return () => {
      arcAnim.stop();
      countAnim.stop();
      node.textContent = item.value;
    };
  }, [inView, reduce, kit.slow, kit.ease, index, arc, item.value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <DepthTiltCard maxTilt={6} className="h-full">
    <CardReveal index={index % 4} className="flex h-full flex-col">
    <div ref={ref} className="flex h-full flex-col">
      <div className="kit-card relative flex flex-1 flex-col items-center gap-6 overflow-hidden p-6 text-center lg:p-8">
        <CardShine />
        <div className="relative grid aspect-square w-full max-w-[13rem] place-items-center">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
            <motion.circle
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="var(--border)"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.slow, ease: kit.ease, delay: (index % 4) * 0.12 }}
            />
            <motion.circle cx="50" cy="50" r="49" fill="none" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: arc }} />
          </svg>
          <p className="sr-only">{item.value}</p>
          <p ref={textRef} aria-hidden="true" className="whitespace-nowrap px-3 text-[length:var(--text-h2)] leading-none tracking-[-0.035em] tabular-nums">
            {item.value}
          </p>
        </div>
        <p className="mt-auto max-w-[14rem] text-balance text-[length:var(--text-small)] text-muted-foreground">{item.label}</p>
      </div>
    </div>
    </CardReveal>
    </DepthTiltCard>
  );
};

const MetricsRingCounters = ({
  tag = "In numbers",
  title = "Trusted by people",
  titleDim = "who like their money calm",
  items = [
    { value: "2.4M", label: "People using the app" },
    { value: "150", label: "Countries where the card works" },
    { value: "4.8", label: "Average App Store rating" },
    { value: "€0", label: "Monthly fee on Standard" },
  ],
  ariaLabel,
  className,
}: MetricsRingCountersProps) => (
  <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col gap-4">
        {tag && (
          <BlurReveal as="p" className="text-[length:var(--text-small)] text-muted-foreground">
            {tag}
          </BlurReveal>
        )}
        <BlurReveal as="h2" delay={0.05} className="max-w-[18ch] text-balance text-[length:var(--text-h1)]">
          <div>{title}</div>
          {titleDim && <div className="text-foreground/50">{titleDim}</div>}
        </BlurReveal>
      </div>
      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {items.map((item, index) => (
          <Counter key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default MetricsRingCounters;
