"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

const heroImg = "/photo/DSC06524.jpg";
const heroLogo = "/logo/BLANC%20COUPE.svg";
const aboutImg = "/photo/DSC08790.jpg";
const gallery1 = "/photo/DSC06524.jpg";
const gallery2 = "/photo/DSC06648.jpg";
const gallery3 = "/photo/DSC06368.jpg";
const gallery4 = "/photo/DSC06492.jpg";
const logoMono = "/logo/Fichier%2013WHT.svg";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Top title band */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <div className="bg-black/20 backdrop-blur-md">
            <div className="container mx-auto px-6 md:px-12 py-4 md:py-5">
              <div className="flex items-center justify-center">
                <div className="flex items-center justify-center gap-4 md:gap-6 w-full">
                  <motion.span
                    aria-hidden="true"
                    className="hidden sm:block h-px flex-1 bg-white/10"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: [0.12, 0.28, 0.12] }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                    }
                  />
                  <div className="flex items-center justify-center gap-3 md:gap-4">
                    <span className="font-sans font-semibold uppercase tracking-[0.28em] text-white/50 text-lg md:text-base">
                      Ryan
                    </span>

                    <div className="relative flex items-center justify-center px-1">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-sans font-black tracking-[0.12em] text-white/[0.10] text-4xl sm:text-5xl"
                      >
                        44
                      </span>
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 96 28"
                        className="w-24 md:w-28 h-6 md:h-7"
                        initial={false}
                      >
                        <motion.path
                          d="M2 14H18L24 6L32 22L40 10H50L58 14H66L72 8L78 20L84 14H94"
                          fill="none"
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          pathLength={1}
                          strokeDasharray={1}
                          strokeDashoffset={1}
                          initial={false}
                          animate={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : {
                                  strokeDashoffset: [1, 0],
                                  opacity: [0, 1, 0],
                                }
                          }
                          transition={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  duration: 1,
                                  repeat: Infinity,
                                  repeatDelay: 9,
                                  ease: "linear",
                                }
                          }
                        />
                      </motion.svg>
                    </div>

                    <span className="font-sans font-semibold uppercase tracking-[0.28em] text-white/50 text-lg md:text-base">
                      Caretti
                    </span>
                  </div>
                  <motion.span
                    aria-hidden="true"
                    className="hidden sm:block h-px flex-1 bg-white/10"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: [0.12, 0.28, 0.12] }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.25,
                          }
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.div style={{ y: yHero }} className="absolute inset-0 z-0">
          <Image
            src={heroImg}
            alt="Rayan Caretti Hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/20" />
        </motion.div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <Image
              src={heroLogo}
              alt="Rayan Caretti Logo"
              width={900}
              height={340}
              unoptimized
              className="w-80 md:w-[28rem] lg:w-[40rem] drop-shadow-2xl h-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* SPONSORS */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-stretch">
            {[
              { name: "Demonchy", subtitle: "Sponsor" },
              { name: "GRS", subtitle: "Sponsor", logoSrc: "/logo/GRS%20logo.png" },
            ].map((sponsor) => (
              <div
                key={sponsor.name}
                className="rounded-sm border border-gray-200 bg-white shadow-sm"
              >
                <div className="p-8 flex items-center gap-6">
                  {sponsor.logoSrc ? (
                    <div className="h-16 w-16 rounded-full border border-gray-200 bg-white flex items-center justify-center overflow-hidden">
                      <Image
                        src={sponsor.logoSrc}
                        alt={`${sponsor.name} logo`}
                        width={64}
                        height={64}
                        className="h-12 w-12 object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-16 w-16 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center">
                      <span className="font-sans font-black text-gray-400 text-lg">
                        {sponsor.name.slice(0, 1)}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-col">
                    <div className="font-sans font-semibold uppercase tracking-widest text-gray-900">
                      {sponsor.name}
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                      {sponsor.subtitle}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 relative bg-[#f8f9fa]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative aspect-3/4 md:aspect-square overflow-hidden rounded-sm shadow-2xl"
            >
              <Image
                src={aboutImg}
                alt="Rayan Caretti Portrait"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 border border-white/20 m-6" />
              <Image
                src={logoMono}
                alt="Logo"
                width={96}
                height={96}
                className="absolute bottom-12 right-12 w-24 opacity-40 mix-blend-overlay h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col justify-center"
            >
              <h3 className="font-sans text-red-600 font-bold tracking-[0.2em] uppercase text-sm mb-4">
                The Driver
              </h3>
              <h2 className="font-sans font-black text-4xl md:text-6xl mb-8 uppercase leading-tight text-gray-900">
                Born for <br />
                The Track.
              </h2>
              <div className="space-y-6 text-gray-600 font-light text-lg leading-relaxed">
                <p>
                  From karting prodigy to rising star in the Formula 3
                  championship, Rayan&apos;s trajectory has been defined by raw
                  pace, calculated aggression, and an unwavering commitment to
                  excellence.
                </p>
                <p>
                  With the ultimate goal of reaching the pinnacle of motorsport,
                  Formula 1, within the next 2-4 years, every race, every test,
                  and every lap is a step closer to the dream. The focus is
                  absolute.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-12 group flex items-center gap-4 text-sm font-sans font-bold uppercase tracking-widest text-gray-900 hover:text-red-600 transition-colors w-fit"
              >
                <span>Read Full Biography</span>
                <span className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-red-600 transition-colors">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section id="news" className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h3 className="font-sans text-red-600 font-bold tracking-[0.2em] uppercase text-sm mb-4">
                Updates
              </h3>
              <h2 className="font-sans font-black text-4xl md:text-5xl uppercase text-gray-900">
                Latest News
              </h2>
            </div>
            <Link
              href="/news"
              className="hidden md:flex items-center gap-2 text-sm font-sans font-bold uppercase tracking-widest text-gray-900 hover:text-red-600 transition-colors"
            >
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: gallery1,
                title: "Strong Points Finish at Spa-Francorchamps",
                date: "AUG 24, 2026",
              },
              {
                img: gallery3,
                title: "Pre-season Testing Highlights: Setting the Pace",
                date: "MAR 12, 2026",
              },
              {
                img: gallery2,
                title: "Announcing the 2026 Championship Campaign",
                date: "JAN 15, 2026",
              },
            ].map((news, i) => (
              <motion.div
                key={news.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-4/3 overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <Image
                    src={news.img}
                    alt={news.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="font-sans text-xs font-bold text-red-600 tracking-widest mb-3">
                  {news.date}
                </div>
                <h4 className="font-sans text-xl font-bold uppercase leading-snug text-gray-900 group-hover:text-red-600 transition-colors">
                  {news.title}
                </h4>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-sans font-bold uppercase tracking-widest text-gray-900 hover:text-red-600 transition-colors"
            >
              View All News <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section id="media" className="py-2 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[gallery1, gallery2, gallery3, gallery4].map((img, i) => (
            <motion.div
              key={img}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden group ${
                i === 0 || i === 3 ? "aspect-square" : "aspect-4/5"
              }`}
            >
              <Image
                src={img}
                alt={`Gallery ${i + 1}`}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
