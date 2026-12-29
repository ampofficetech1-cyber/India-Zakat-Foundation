// "use client";

// import * as React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { AnimatePresence, motion } from "framer-motion";
// import { ArrowRight, BadgeCheck, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { formatINR, percentFunded } from "@/lib/utils";
// import { causes } from "@/lib/data/causes";

// const heroCause = causes[0];

// const ROTATING_WORDS = ["next chapter.", "classroom.", "recovery.", "livelihood.", "new beginning."];

// const TICKER = [
//   { name: "Fatima R.", amount: 5000, when: "2 min ago" },
//   { name: "Anonymous", amount: 25000, when: "9 min ago" },
//   { name: "Imran S.", amount: 10000, when: "16 min ago" },
//   { name: "Sana K.", amount: 1000, when: "24 min ago" },
// ];

// const AVATAR_SEEDS = ["farhana", "imran", "ayesha", "salim"];

// const MARQUEE_ITEMS = [
//   "Education",
//   "Healthcare",
//   "Orphan Support",
//   "Relief Fund",
//   "Livelihood",
//   "Scholarship",
//   "Women Empowerment",
//   "Nikah Support",
// ];

// const SPARKLES = [
//   { top: "8%", left: "-3%", size: 14, delay: 0 },
//   { top: "55%", left: "-5%", size: 10, delay: 1.2 },
//   { top: "-4%", left: "68%", size: 12, delay: 0.6 },
//   { top: "82%", left: "96%", size: 12, delay: 1.8 },
// ];

// export function Hero() {
//   const percent = percentFunded(heroCause.raised, heroCause.goal);
//   const [wordIndex, setWordIndex] = React.useState(0);
//   const [tickerIndex, setTickerIndex] = React.useState(0);

//   React.useEffect(() => {
//     const w = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2600);
//     const t = setInterval(() => setTickerIndex((i) => (i + 1) % TICKER.length), 3400);
//     return () => {
//       clearInterval(w);
//       clearInterval(t);
//     };
//   }, []);

//   const tick = TICKER[tickerIndex];

//   return (
//     <section className="relative overflow-hidden bg-secondary">
//       {/* backdrop layers */}
//       <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
//       <motion.div
//         aria-hidden
//         className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
//         animate={{ y: [0, 30, 0], opacity: [0.7, 1, 0.7] }}
//         transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
//       />
//       <motion.div
//         aria-hidden
//         className="pointer-events-none absolute -right-24 -top-16 h-[28rem] w-[28rem] rounded-full bg-info/10 blur-3xl"
//         animate={{ y: [0, -24, 0] }}
//         transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
//       />

//       <div className="container-page relative grid grid-cols-1 items-center gap-14 pb-14 pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:pt-24">
//         {/* Left: copy */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//         >
//           <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80">
//             <Sparkles className="h-3.5 w-3.5 text-brand" />
//             India's Zakat-based crowdfunding platform
//           </span>

//           <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
//             Turn your Zakat into someone's{" "}
//             <span className="relative inline-block min-w-[9ch] text-brand">
//               <AnimatePresence mode="wait">
//                 <motion.span
//                   key={ROTATING_WORDS[wordIndex]}
//                   initial={{ opacity: 0, y: 14 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -14 }}
//                   transition={{ duration: 0.35, ease: "easeOut" }}
//                   className="inline-block"
//                 >
//                   {ROTATING_WORDS[wordIndex]}
//                 </motion.span>
//               </AnimatePresence>
//             </span>
//           </h1>

//           <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-white/65 sm:text-lg">
//             Verified education, healthcare, and relief causes across India — every rupee tracked from
//             your account to the beneficiary, with 12A/80G receipts and Shari'ah compliance built in.
//           </p>

//           <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//             <Button size="lg" asChild className="shadow-glow">
//               <Link href="/causes">
//                 Explore Causes <ArrowRight className="h-4 w-4" />
//               </Link>
//             </Button>
//             <Button
//               size="lg"
//               variant="outline"
//               className="border-white/20 text-white hover:bg-white/10"
//               asChild
//             >
//               <Link href="/how-it-works">See how it works</Link>
//             </Button>
//           </div>

//           {/* avatar stack + trust chip */}
//           <div className="mt-10 flex items-center gap-4">
//             <div className="flex -space-x-2.5">
//               {AVATAR_SEEDS.map((seed) => (
//                 <Image
//                   key={seed}
//                   src={`https://i.pravatar.cc/64?u=${seed}`}
//                   alt=""
//                   width={36}
//                   height={36}
//                   className="rounded-full border-2 border-secondary"
//                 />
//               ))}
//               <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-secondary bg-brand text-[10px] font-bold text-brand-foreground">
//                 37K+
//               </span>
//             </div>
//             <p className="text-xs leading-snug text-white/60">
//               <span className="font-semibold text-white">37,800+ donors</span> trust IndiaZakat
//               <br />
//               with their Zakat every year
//             </p>
//           </div>

//           <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/70">
//             <div className="flex items-center gap-2 text-xs font-medium">
//               <ShieldCheck className="h-4 w-4 text-success" /> 12A/80G Compliant
//             </div>
//             <div className="flex items-center gap-2 text-xs font-medium">
//               <BadgeCheck className="h-4 w-4 text-info" /> Shari'ah Reviewed
//             </div>
//             <div className="flex items-center gap-2 text-xs font-medium">
//               <HeartHandshake className="h-4 w-4 text-brand" /> 100% to the cause
//             </div>
//           </div>
//         </motion.div>

//         {/* Right: layered visual */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.96 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
//           className="relative"
//         >
//           {/* tilted brand frame behind the image */}
//           <div
//             aria-hidden
//             className="pointer-events-none absolute inset-0 -rotate-2 rounded-[2rem] border border-brand/30 bg-brand/10"
//           />
//           <div
//             aria-hidden
//             className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-brand/10 blur-2xl"
//           />

//           {/* floating sparkles */}
//           {SPARKLES.map((s, i) => (
//             <motion.span
//               key={i}
//               aria-hidden
//               className="pointer-events-none absolute z-10 text-brand"
//               style={{ top: s.top, left: s.left }}
//               animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4], rotate: [0, 20, 0] }}
//               transition={{ duration: 3.6, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
//             >
//               <Sparkles style={{ width: s.size, height: s.size }} />
//             </motion.span>
//           ))}

//           <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
//             <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10]">
//               {/* Ken Burns slow zoom */}
//               <motion.div
//                 className="absolute inset-0"
//                 animate={{ scale: [1, 1.08, 1] }}
//                 transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
//               >
//                 <Image
//                   src={heroCause.coverImage}
//                   alt={heroCause.title}
//                   fill
//                   className="object-cover"
//                   priority
//                   sizes="(min-width: 1024px) 55vw, 100vw"
//                 />
//               </motion.div>
//               <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/15 to-transparent" />
//             </div>

//             {/* spinning seal */}
//             <div className="absolute right-4 top-4 hidden h-20 w-20 sm:block">
//               <motion.svg
//                 viewBox="0 0 100 100"
//                 className="h-full w-full"
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//               >
//                 <defs>
//                   <path id="sealCircle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
//                 </defs>
//                 <circle cx="50" cy="50" r="48" fill="rgba(35,38,51,0.55)" />
//                 <text fill="#F6C000" fontSize="11" fontWeight="700" letterSpacing="2.5">
//                   <textPath href="#sealCircle">100% ZAKAT • SHARI'AH COMPLIANT •</textPath>
//                 </text>
//               </motion.svg>
//               <span className="absolute inset-0 flex items-center justify-center">
//                 <BadgeCheck className="h-6 w-6 text-brand" />
//               </span>
//             </div>

//             {/* featured cause bar */}
//             <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lift backdrop-blur sm:inset-x-5 sm:bottom-5">
//               <div className="flex flex-wrap items-end justify-between gap-3">
//                 <div className="min-w-0">
//                   <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-hover">
//                     Featured Cause
//                   </p>
//                   <p className="mt-0.5 line-clamp-1 text-sm font-semibold text-charcoal">
//                     {heroCause.title}
//                   </p>
//                   <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
//                     <span className="font-semibold text-charcoal">
//                       {formatINR(heroCause.raised, true)} raised
//                     </span>
//                     <span>of {formatINR(heroCause.goal, true)}</span>
//                     <span className="font-semibold text-brand-hover">{percent}%</span>
//                   </div>
//                   <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
//                     <motion.div
//                       className="h-full rounded-full bg-brand"
//                       initial={{ width: 0 }}
//                       animate={{ width: `${percent}%` }}
//                       transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
//                     />
//                   </div>
//                 </div>
//                 <Button size="sm" asChild className="shrink-0">
//                   <Link href={`/causes/${heroCause.slug}`}>Donate</Link>
//                 </Button>
//               </div>
//             </div>
//           </div>

//           {/* floating: impact card */}
//           <motion.div
//             initial={{ opacity: 0, y: -14 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.5 }}
//             className="absolute -left-5 -top-6 hidden rounded-2xl border border-border bg-card p-4 shadow-lift md:block"
//           >
//             <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-hover">Your impact</p>
//             <p className="mt-0.5 text-2xl font-bold text-charcoal">₹10,000</p>
//             <p className="text-xs text-muted-foreground">educates one child for a full year</p>
//           </motion.div>

//           {/* floating: rotating live donation ticker */}
//           <motion.div
//             initial={{ opacity: 0, x: 16 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.7 }}
//             className="absolute -right-4 top-1/3 hidden w-60 md:block"
//           >
//             <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-lift">
//               <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
//                 <HeartHandshake className="h-4.5 w-4.5" />
//                 <motion.span
//                   className="absolute right-0 top-0 h-2 w-2 rounded-full bg-success"
//                   animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
//                   transition={{ duration: 1.8, repeat: Infinity }}
//                 />
//               </span>
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={tickerIndex}
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -8 }}
//                   transition={{ duration: 0.3 }}
//                   className="min-w-0"
//                 >
//                   <p className="truncate text-xs font-semibold text-charcoal">
//                     {tick.name} donated {formatINR(tick.amount)}
//                   </p>
//                   <p className="text-[10px] text-muted-foreground">{tick.when}</p>
//                 </motion.div>
//               </AnimatePresence>
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* scrolling category marquee ribbon */}
//       <div className="relative border-t border-white/10 py-4">
//         <div className="mask-fade-x overflow-hidden">
//           <div className="flex w-max animate-marquee items-center gap-8">
//             {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
//               <span key={i} className="flex items-center gap-8 text-sm font-semibold text-white/40">
//                 {item}
//                 <span className="h-1.5 w-1.5 rounded-full bg-brand/60" />
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, FileCheck2, HandCoins, HeartHandshake, ScrollText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatINR, percentFunded } from "@/lib/utils";
import { getFeaturedCauses } from "@/lib/data/causes";

const heroCauses = getFeaturedCauses();

const ROTATING_WORDS = ["next chapter.", "classroom.", "recovery.", "livelihood.", "new beginning."];

const TICKER = [
  { name: "Fatima R.", amount: 5000, when: "2 min ago" },
  { name: "Anonymous", amount: 25000, when: "9 min ago" },
  { name: "Imran S.", amount: 10000, when: "16 min ago" },
  { name: "Sana K.", amount: 1000, when: "24 min ago" },
];

const AVATAR_SEEDS = ["farhana", "imran", "ayesha", "salim"];

const TRUST_BADGES = [
  { icon: ScrollText, label: "Shari'ah Compliant" },
  { icon: BadgeCheck, label: "Genuine & Verified Causes" },
  { icon: HeartHandshake, label: "Full Amount Disbursement" },
  { icon: HandCoins, label: "0% Platform Fees" },
  { icon: FileCheck2, label: "12A/80G Compliance" },
];

const MARQUEE_ITEMS = [
  "Education",
  "Healthcare",
  "Orphan Support",
  "Relief Fund",
  "Livelihood",
  "Scholarship",
  "Women Empowerment",
  "Nikah Support",
];

const SPARKLES = [
  { top: "8%", left: "-3%", size: 14, delay: 0 },
  { top: "55%", left: "-5%", size: 10, delay: 1.2 },
  { top: "-4%", left: "68%", size: 12, delay: 0.6 },
  { top: "82%", left: "96%", size: 12, delay: 1.8 },
];

export function Hero() {
  const [wordIndex, setWordIndex] = React.useState(0);
  const [tickerIndex, setTickerIndex] = React.useState(0);
  const [causeIndex, setCauseIndex] = React.useState(0);

  React.useEffect(() => {
    const w = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2600);
    const t = setInterval(() => setTickerIndex((i) => (i + 1) % TICKER.length), 3400);
    const c = setInterval(() => setCauseIndex((i) => (i + 1) % heroCauses.length), 5200);
    return () => {
      clearInterval(w);
      clearInterval(t);
      clearInterval(c);
    };
  }, []);

  const tick = TICKER[tickerIndex];
  const activeCause = heroCauses[causeIndex];
  const percent = percentFunded(activeCause.raised, activeCause.goal);

  return (
    <section className="relative overflow-hidden bg-secondary">
      {/* backdrop layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-16 h-[28rem] w-[28rem] rounded-full bg-info/10 blur-3xl"
        animate={{ y: [0, -24, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-10 pb-10 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:pb-12 lg:pt-16">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
            <Sparkles className="h-3.5 w-3.5 text-success" />
            India's Zakat-based crowdfunding platform
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            Turn your Zakat into someone's{" "}
            <span className="relative inline-block text-brand lg:min-w-[9ch]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="inline-block"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-balance text-base leading-relaxed text-white/80 sm:text-lg">
            Verified education, healthcare, and relief causes across India — every rupee tracked from
            your account to the beneficiary, with 12A/80G receipts and Shari'ah compliance built in.
          </p>

          <div className="mt-7 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:w-auto lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <Link href="/causes">
                Donate Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/how-it-works">See how it works</Link>
            </Button>
          </div>

          {/* avatar stack + trust chip */}
          <div className="mt-8 flex items-center justify-center gap-4 text-left lg:justify-start">
            <div className="flex -space-x-2.5">
              {AVATAR_SEEDS.map((seed) => (
                <Image
                  key={seed}
                  src={`https://i.pravatar.cc/64?u=${seed}`}
                  alt=""
                  width={36}
                  height={36}
                  className="rounded-full border-2 border-secondary"
                />
              ))}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-secondary bg-success text-[10px] font-bold text-white">
                37K+
              </span>
            </div>
            <p className="text-sm leading-snug text-white/80">
              <span className="font-semibold text-white">37,800+ donors</span> trust IndiaZakat
              <br />
              with their Zakat every year
            </p>
          </div>
        </motion.div>

        {/* Right: layered rotating visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          {/* tilted accent frame behind the image */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -rotate-2 rounded-[2rem] border border-success/30 bg-success/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-success/10 blur-2xl"
          />

          {/* floating sparkles */}
          {SPARKLES.map((s, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="pointer-events-none absolute z-10 text-emerald-300"
              style={{ top: s.top, left: s.left }}
              animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4], rotate: [0, 20, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
            >
              <Sparkles style={{ width: s.size, height: s.size }} />
            </motion.span>
          ))}

          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10]">
              {/* rotating cause images with cross-fade + Ken Burns */}
              <AnimatePresence>
                <motion.div
                  key={activeCause.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1.12 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 1, ease: "easeInOut" },
                    scale: { duration: 6, ease: "linear" },
                  }}
                >
                  <Image
                    src={activeCause.coverImage}
                    alt={activeCause.title}
                    fill
                    className="object-cover"
                    priority={causeIndex === 0}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/15 to-transparent" />
            </div>

            {/* spinning seal */}
            <div className="absolute right-4 top-4 hidden h-20 w-20 sm:block">
              <motion.svg
                viewBox="0 0 100 100"
                className="h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <defs>
                  <path id="sealCircle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <circle cx="50" cy="50" r="48" className="fill-secondary/70" />
                <text className="fill-emerald-300" fontSize="11" fontWeight="700" letterSpacing="2.5">
                  <textPath href="#sealCircle">100% ZAKAT • SHARI'AH COMPLIANT •</textPath>
                </text>
              </motion.svg>
              <span className="absolute inset-0 flex items-center justify-center">
                <BadgeCheck className="h-6 w-6 text-emerald-300" />
              </span>
            </div>

            {/* featured cause bar — syncs with the rotating image */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border/60 bg-card/95 p-4 shadow-lift backdrop-blur sm:inset-x-5 sm:bottom-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-success">
                      Featured Cause
                    </p>
                    <div className="flex gap-1">
                      {heroCauses.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCauseIndex(i)}
                          aria-label={`Show featured cause ${i + 1}`}
                          className={
                            i === causeIndex
                              ? "h-1.5 w-5 rounded-full bg-success transition-all"
                              : "h-1.5 w-1.5 rounded-full bg-foreground/20 transition-all hover:bg-foreground/40"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCause.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="mt-0.5 line-clamp-1 text-sm font-semibold text-card-foreground">
                        {activeCause.title}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold text-success">
                          {formatINR(activeCause.raised, true)} raised
                        </span>
                        <span>of {formatINR(activeCause.goal, true)}</span>
                        <span className="font-semibold text-success">{percent}%</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-success"
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <Button size="sm" asChild className="shrink-0">
                  <Link href={`/causes/${activeCause.slug}`}>Donate</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* floating: impact card */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -left-5 -top-6 hidden rounded-2xl border border-border bg-card p-4 shadow-lift md:block"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-success">Your impact</p>
            <p className="mt-0.5 text-2xl font-bold text-card-foreground">₹10,000</p>
            <p className="text-xs text-muted-foreground">educates one child for a full year</p>
          </motion.div>

          {/* floating: rotating live donation ticker */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -right-4 top-1/3 hidden w-60 md:block"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-lift">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                <HeartHandshake className="h-4.5 w-4.5" />
                <motion.span
                  className="absolute right-0 top-0 h-2 w-2 rounded-full bg-success"
                  animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tickerIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="min-w-0"
                >
                  <p className="truncate text-xs font-semibold text-card-foreground">
                    {tick.name} donated {formatINR(tick.amount)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{tick.when}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* single-line trust bar */}
      <div className="relative border-t border-white/10 py-3.5">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/85 lg:flex-nowrap lg:justify-between">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 whitespace-nowrap text-xs font-medium sm:text-sm"
            >
              <Icon className="h-4 w-4 shrink-0 text-success" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* scrolling category marquee ribbon */}
      <div className="relative border-t border-white/10 py-3.5">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-8 text-sm font-semibold text-white/80">
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}