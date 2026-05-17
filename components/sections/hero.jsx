"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "12k+", label: "Active students" },
  { value: "94%", label: "Career placement" },
  { value: "80+", label: "Degree programs" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-white pt-12 sm:pt-16"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_22%,rgba(20,184,166,0.16),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(99,102,241,0.14),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-white to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-800 shadow-sm">
            <Sparkles className="size-4" />
            Fall 2026 admissions are open
          </div>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-normal text-zinc-950 sm:text-5xl lg:text-6xl">
            Build your future at a campus designed for tomorrow.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
            BrightCampus brings rigorous academics, hands-on research, and
            career-ready mentorship into one connected university experience.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-11 rounded-lg px-5 text-sm shadow-lg shadow-zinc-950/10"
            >
              <Link href="#">
                Apply Now
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-zinc-200 bg-white/80 px-5 text-sm shadow-sm backdrop-blur"
            >
              <Link href="#programmes">Explore Programs</Link>
            </Button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-zinc-200 pt-6 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold tracking-normal text-zinc-950 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium leading-5 text-zinc-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-teal-200/70 via-indigo-200/60 to-amber-100/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white shadow-2xl shadow-zinc-950/15">
            <div className="relative aspect-4/5 sm:aspect-5/4 lg:aspect-4/5">
              <Image
                src="/hero/1.avif"
                alt="Students walking together on a university campus"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute -left-2 top-8 max-w-52 rounded-xl border border-white/80 bg-white/90 p-1.5 px-2 md:p-4 shadow-xl shadow-zinc-950/10 backdrop-blur sm:-left-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <GraduationCap className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-950">Top 5%</p>
                <p className="text-xs text-zinc-500">national outcomes</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 bottom-24 max-w-56 rounded-xl border border-white/80 bg-white/90 p-1.5 px-2 md:p-4 shadow-xl shadow-zinc-950/10 backdrop-blur sm:-right-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <BookOpen className="size-4" />
                </span>
                <p className="text-sm font-semibold text-zinc-950">
                  Research labs
                </p>
              </div>
              <p className="text-sm font-bold text-teal-700">42</p>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
              <div className="h-full w-4/5 rounded-full bg-teal-500" />
            </div>
          </div>

          <div className="absolute -bottom-5 left-1/2 flex w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 rounded-xl border border-white/80 bg-zinc-950/90 p-1.5 px-2 sm:p-4 text-white shadow-xl shadow-zinc-950/20 backdrop-blur">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Users className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">
                A connected student community
              </p>
              <p className="text-xs text-white/65">
                180+ clubs, teams, and academic cohorts
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
