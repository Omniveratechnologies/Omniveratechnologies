
import Positioning from "../components/Positioning";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Building2,
  Cpu,
  Globe2,
  Layers3,
} from "lucide-react";

import { nav } from "../data/content";

const quickLinkCopy = {
  "/products": "Explore our in-house software products.",
  "/services":
    "Web, mobile, SaaS, CRM, PMS and automation engineering.",
  "/about-us": "Learn about Omnivera and how we build technology.",
  "/contact-us": "Start a conversation about your next product.",
  "/why-choose-us": "A product-led approach to building technology.",
  "/company-profile":
    "Company information for partners and procurement teams.",
};

const capabilities = [
  {
    icon: Layers3,
    title: "Product Engineering",
    description:
      "From product strategy to scalable production-ready software.",
  },
  {
    icon: Globe2,
    title: "Web & Mobile",
    description:
      "Modern web platforms and mobile experiences built for real users.",
  },
  {
    icon: Building2,
    title: "Business Systems",
    description:
      "PMS, POS, CRM and operational platforms for growing businesses.",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description:
      "Intelligent workflows that reduce repetitive operational work.",
  },
];

export default function Home() {
  const tiles = nav.filter((n) => n.to !== "/");

  return (
    <main className="overflow-hidden bg-[#07111e] text-white">
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate overflow-hidden border-b border-white/10 bg-[#07111e]"
      >
        {/* Background image */}
        <div className="absolute inset-x-0 top-0 z-0 h-[clamp(220px,65vw,360px)] overflow-hidden sm:inset-0 sm:h-full">
          <img
            src="/Images/IMG_5001.PNG"
            alt="Omnivera Technologies office"
            className="h-full w-full object-cover object-[70%_center] sm:object-[65%_center] lg:object-[60%_center]"
          />

          {/* Mobile image overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#07111e]/10 via-transparent to-[#07111e] sm:hidden" />

          {/* Desktop left overlay */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#07111e]/75 via-[#07111e]/55 via-40% to-transparent sm:block lg:via-45%" />

          {/* Desktop top and bottom overlays */}
          <div className="absolute inset-0 hidden bg-gradient-to-t from-[#07111e]/30 via-transparent to-[#07111e]/10 sm:block" />
        </div>

        {/* Hero content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col pt-[clamp(235px,67vw,375px)] pb-12 sm:min-h-[580px] sm:justify-center sm:py-20 md:min-h-[620px] lg:min-h-[calc(100vh-80px)] lg:py-24">
            <div className="w-full max-w-[650px] sm:w-[78%] md:w-[70%] lg:w-[58%] lg:translate-y-24">
              <div className="home-positioning-copy">
                <h1 className="font-display text-[clamp(29px,7.5vw,36px)] font-bold leading-[1.13] tracking-[-0.04em] text-white drop-shadow-md sm:text-[42px] md:text-[50px] lg:text-[58px] xl:text-[64px]">
                  <span className="block">Technology Solutions</span>
                  <span className="block">and Products for</span>
                  <span className="block text-sky-400">
                    Modern Businesses
                  </span>
                </h1>

                <p className="mt-4 max-w-[470px] text-[14px] leading-7 text-slate-200 drop-shadow-sm sm:mt-5 sm:text-[15px] md:text-base">
                  We build scalable software products and deliver custom
                  technology solutions that solve real business problems.
                </p>
              </div>

              {/* Hero buttons */}
              <div className="mt-7 flex w-full flex-col gap-3 min-[380px]:flex-row min-[380px]:flex-wrap sm:mt-8 sm:gap-4">
                <Link
                  to="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3.5 text-sm font-semibold text-[#07111e] shadow-lg shadow-sky-500/20 transition duration-300 hover:-translate-y-1 hover:bg-sky-400 min-[380px]:w-auto sm:px-7"
                >
                  Talk to Us
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  to="/products"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-sky-400/60 hover:bg-white/10 min-[380px]:w-auto sm:px-7"
                >
                  Explore Products
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POSITIONING SECTION */}
      <Positioning />

      {/* CAPABILITIES SECTION */}
      <section className="border-t border-white/[0.07] bg-[#091522] py-14 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400 sm:text-sm">
              What We Do
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Technology built around your business
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              We combine product thinking, engineering expertise and modern
              technology to create solutions that help businesses move forward.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 auto-rows-fr items-stretch gap-4 min-[360px]:grid-cols-2 sm:mt-14 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex h-full min-w-0 flex-col rounded-xl border border-white/[0.08] bg-[#0d1c2b] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#102338] sm:p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400 transition group-hover:bg-sky-400 group-hover:text-[#07111e]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK LINKS SECTION */}
      <section className="border-t border-white/[0.07] bg-[#07111e] py-14 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400 sm:text-sm">
              Explore Omnivera
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Discover what we can build together
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              Explore our products, services and company to understand how
              Omnivera can support your technology goals.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 auto-rows-fr items-stretch gap-4 min-[360px]:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-3">
            {tiles.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                className="group flex h-full min-h-[150px] min-w-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0d1c2b] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#102338] sm:min-h-[165px] sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white transition group-hover:text-sky-400">
                    {t.label}
                  </h3>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-400"
                  />
                </div>

                <p className="mt-5 text-sm leading-6 text-slate-400">
                  {quickLinkCopy[t.to]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
