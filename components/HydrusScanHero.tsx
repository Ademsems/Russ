"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/*
 * Homepage hero: "Hydrus, X-rayed".
 * The official Advanced Navigation X-ray render (public/images/hydrus/hydrus-01.png) starts as a
 * backlit silhouette. Scroll drives a scan line across it that reveals the real render, then
 * callouts and spec readouts appear. All wording comes from the approved content keys.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const ACCENT = "#5B8CFF";
const RENDER = "/images/hydrus/hydrus-01.png";
const BACKDROP = "/images/hydrus/hydrus-07.jpg";

// Points on the render, as fractions of its width/height (1317 x 857 source).
const CALLOUTS = [
  { key: "hydrus.capabilities.cap5_title", fallback: "4K 60FPS Camera", x: 0.84, y: 0.74, dx: -40, dy: 110, at: 0.5 },
  { key: "hydrus.capabilities.cap6_title", fallback: "Hubless Thrusters", x: 0.49, y: 0.13, dx: -120, dy: -55, at: 0.56 },
  { key: "hydrus.capabilities.cap1_title", fallback: "AI-Enhanced INS", x: 0.61, y: 0.55, dx: -330, dy: 60, at: 0.62 },
] as const;

const STATS = [1, 2, 3, 4] as const;

type C = (key: string, fallback?: string) => string;

interface Props {
  c: C; // home page content
  h: C; // hydrus page content
}

export default function HydrusScanHero({ c, h }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Function transform opts out of native scroll-timeline acceleration, which mis-maps target offsets.
  const scrollYProgress = useTransform(raw, (v) => v);

  // 0 -> 100 (% of render width revealed)
  const reveal = useTransform(scrollYProgress, [0.04, 0.44], [0, 100], { clamp: true });
  const clip = useTransform(reveal, (v) => `inset(0 ${100 - v}% 0 0)`);
  const scanLeft = useTransform(reveal, (v) => `${v}%`);
  const scanOpacity = useTransform(reveal, [0, 2, 96, 100], [0, 1, 1, 0]);
  const silhouetteOpacity = useTransform(reveal, [90, 100], [1, 0]);
  const renderScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.02]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const statsOpacity = useTransform(scrollYProgress, [0.68, 0.78], [0, 1]);
  const statsY = useTransform(scrollYProgress, [0.68, 0.78], [16, 0]);

  const still = !!reduce;

  return (
    <section
      ref={ref}
      aria-label="Hydrus"
      className={still ? "relative bg-[#05080D]" : "relative bg-[#05080D] h-[260vh]"}
    >
      <div className={still ? "relative min-h-screen overflow-hidden" : "sticky top-0 h-screen overflow-hidden"}>
        {/* Ground: their own cave footage, pushed almost to black */}
        <div className="absolute inset-0">
          <Image src={BACKDROP} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.16] saturate-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05080D] via-[#05080D]/85 to-[#05080D]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05080D] via-transparent to-[#05080D]/70" />
          {!still && <div className="caustics absolute inset-0" aria-hidden />}
          <div className="grain absolute inset-0" aria-hidden />
        </div>

        <div className="relative h-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-10 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-6 lg:gap-4">
          {/* Copy: approved text, unchanged keys. Visible on first paint. */}
          <div className="max-w-xl">
            <span className="mono inline-block text-[11px] tracking-[0.22em] uppercase text-white/55 border border-white/15 px-3 py-1.5 rounded-sm">
              {c("home.hero.badge", "Authorised Dealer · Slovakia · CZ · AT · HU")}
            </span>
            <motion.h1
              initial={still ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="mt-6 text-white font-semibold tracking-[-0.035em] leading-[1.0] text-[clamp(2.4rem,5.2vw,4.75rem)]"
            >
              {c("home.hero.headline_line1", "Precision Navigation Technology,")}{" "}
              <span style={{ color: ACCENT }}>{c("home.hero.headline_accent", "Delivered.")}</span>
            </motion.h1>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-white/55 max-w-[52ch]">
              {c(
                "home.hero.subheadline",
                "RKC Technology is the authorised dealer for Advanced Navigation across Slovakia, the Czech Republic, Austria, and Hungary — bringing world-class underwater, marine, and inertial navigation systems to Central Europe."
              )}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#products"
                className="px-6 py-3 bg-white text-[#05080D] text-sm font-semibold rounded-sm hover:bg-white/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {c("home.hero.cta_primary", "Explore Products")}
              </Link>
              <Link
                href="#contact"
                className="px-6 py-3 border border-white/25 text-white text-sm font-semibold rounded-sm hover:border-white/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {c("home.hero.cta_secondary", "Get In Touch")}
              </Link>
            </div>
          </div>

          {/* The scan */}
          <motion.div style={still ? undefined : { scale: renderScale }} className="relative w-full max-w-[860px] justify-self-center lg:justify-self-end">
            <div className="relative w-full" style={{ aspectRatio: "1317 / 857" }}>
              {/* Silhouette, rim-lit */}
              {!still && (
                <motion.div style={{ opacity: silhouetteOpacity }} className="absolute inset-0">
                  <Image
                    src={RENDER}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 58vw"
                    className="object-contain"
                    style={{
                      filter: "grayscale(1) brightness(0.55) sepia(1) hue-rotate(185deg) saturate(2.2)",
                      opacity: 0.22,
                    }}
                  />
                </motion.div>
              )}
              {/* Revealed render */}
              <motion.div style={still ? undefined : { clipPath: clip }} className="absolute inset-0">
                <Image
                  src={RENDER}
                  alt="Hydrus autonomous underwater vehicle, X-ray view showing thrusters, electronics and camera"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 58vw"
                  className="object-contain"
                />
              </motion.div>
              {/* Scan line */}
              {!still && (
                <motion.div
                  aria-hidden
                  style={{ left: scanLeft, opacity: scanOpacity }}
                  className="absolute top-[-4%] bottom-[-4%] w-px -translate-x-1/2"
                >
                  <div className="absolute inset-0" style={{ background: ACCENT, boxShadow: `0 0 18px 2px ${ACCENT}` }} />
                  <div
                    className="absolute top-0 bottom-0 right-0 w-24"
                    style={{ background: `linear-gradient(to left, rgba(91,140,255,0.22), transparent)` }}
                  />
                </motion.div>
              )}
              {/* Callouts (desktop) */}
              <div className="hidden lg:block">
                {CALLOUTS.map((p) => (
                  <Callout key={p.key} p={p} label={h(p.key, p.fallback)} progress={scrollYProgress} still={still} />
                ))}
              </div>
            </div>

            {/* Readouts: the four approved Hydrus stats */}
            <motion.dl
              style={still ? undefined : { opacity: statsOpacity, y: statsY }}
              className="mt-6 lg:mt-2 grid grid-cols-4 border-t border-white/10"
            >
              {STATS.map((n) => (
                <div key={n} className="pt-4 pr-3">
                  <dd className="mono text-white text-[clamp(1.1rem,2.2vw,1.9rem)] tracking-[-0.02em]">
                    {h(`hydrus.hero.stat${n}_value`)}
                  </dd>
                  <dt className="mono mt-1 text-[10px] tracking-[0.2em] uppercase text-white/60">
                    {h(`hydrus.hero.stat${n}_label`)}
                  </dt>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>

        {!still && (
          <motion.div
            style={{ opacity: hintOpacity }}
            className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none"
          >
            <span className="mono text-white/35 text-[10px] tracking-[0.3em] uppercase">{c("home.hero.scroll_label", "Scroll")}</span>
            <span className="block w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Callout({
  p,
  label,
  progress,
  still,
}: {
  p: (typeof CALLOUTS)[number];
  label: string;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const opacity = useTransform(progress, [p.at, p.at + 0.06], [0, 1]);
  const draw = useTransform(progress, [p.at, p.at + 0.06], [0, 1]);
  const left = p.dx >= 0 && false;
  return (
    <motion.div
      style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, opacity: still ? 1 : opacity }}
      className="absolute pointer-events-none"
    >
      <span className="absolute -translate-x-1/2 -translate-y-1/2 block w-2.5 h-2.5 rounded-full border border-white bg-[#05080D]" />
      <svg className="absolute overflow-visible" width="1" height="1" aria-hidden>
        <motion.path
          d={`M0 0 L${p.dx} ${p.dy} L${p.dx + (left ? 40 : -40)} ${p.dy}`}
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="1"
          style={{ pathLength: still ? 1 : draw }}
        />
      </svg>
      <span
        className="mono absolute whitespace-nowrap text-[12px] tracking-[0.14em] uppercase text-white bg-[#05080D]/70 px-1.5 py-0.5"
        style={{
          left: p.dx + (left ? 48 : -48),
          top: p.dy,
          transform: `translate(${left ? "0" : "-100%"}, -50%)`,
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}
