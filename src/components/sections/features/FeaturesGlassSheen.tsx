import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine, { CardReveal, HaloRings } from "@/components/kit/CardShine";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Feature = { title: string; description?: string; href?: string; linkText?: string; imageSrc?: string; imageAlt?: string };

type FeaturesGlassSheenProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  description?: string;
  items?: Feature[];
  ariaLabel?: string;
  className?: string;
};

const SheenCard = ({ item, index }: { item: Feature; index: number }) => (
  <DepthTiltCard maxTilt={6} className="h-full">
    <CardReveal index={index % 3} className="h-full">
      <div className={cn("kit-card relative flex h-full flex-col gap-8 overflow-hidden p-6 lg:p-8", item.imageSrc && "pt-1.5 lg:pt-1.5")}>
        <CardShine />
        {item.imageSrc && (
          <div className="relative -mx-[calc(1.5rem-0.375rem)] aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)] bg-deep lg:-mx-[calc(2rem-0.375rem)]">
            <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover opacity-75 saturate-[0.85]" />
          </div>
        )}
        <div className="relative grid size-12 shrink-0 place-items-center">
          <HaloRings
            breathe={false}
            delay={(index % 3) * 0.09 + 0.3}
            rings={[
              { inset: "0" },
              { inset: "-0.4375rem", className: "text-border opacity-50" },
            ]}
            className="absolute inset-0"
          />
          <p aria-hidden="true" className="text-[length:var(--text-small)] tabular-nums text-muted-foreground">{pad(index + 1)}</p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-balance text-[length:var(--text-h3)] [overflow-wrap:anywhere]">{item.title}</h3>
          {item.description && <p className="max-w-[22rem] text-balance text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">{item.description}</p>}
        </div>
        {item.href && (
          <a href={item.href} className="btn-link mt-auto self-start">
            {item.linkText ?? "Learn more"}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current">
              <path d="M2 8h12M9 3l5 5-5 5" strokeWidth="1.5" />
            </svg>
          </a>
        )}
      </div>
    </CardReveal>
  </DepthTiltCard>
);

const FeaturesGlassSheen = ({
  tag = "Features",
  title = "Everything in one app",
  titleDim = "and nothing you do not need",
  description = "Spend, save and send from one calm screen.",
  items = [
    { title: "Instant cards", description: "A virtual card the moment you sign up, ready for Apple Pay and Google Pay." },
    { title: "Spaces for saving", description: "Split your money into goals that earn interest every day." },
    { title: "Send in seconds", description: "Pay friends by phone number, free and instant, any time." },
    { title: "Spend abroad", description: "Real exchange rates in 40 currencies, no markup at the till." },
    { title: "Freeze in a tap", description: "Lost your card? Freeze it, then unfreeze when it turns up." },
    { title: "Clear insights", description: "Every payment sorted by itself, with a weekly summary in plain words." },
  ],
  ariaLabel,
  className,
}: FeaturesGlassSheenProps) => (
  <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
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
        {description && (
          <BlurReveal as="p" delay={0.15} className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
            {description}
          </BlurReveal>
        )}
      </div>
      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {items.map((item, index) => (
          <SheenCard key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesGlassSheen;
