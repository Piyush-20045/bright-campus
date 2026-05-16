"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight, StarIcon } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/constants/testimonials";

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const maxPage = testimonials.length - 1; // show 1 at a time

  const go = (p) => setPage(Math.max(0, Math.min(p, maxPage)));

  return (
    <section id="testimonials" className="bg-white px-5 py-20 sm:px-7">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
          {/* Left — title + controls */}
          <div className="w-full flex-none lg:w-[280px] lg:pt-1">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-teal-600">
              Testimonials
            </p>
            <h2 className="mb-4 text-3xl font-bold leading-tight text-zinc-950 sm:text-5xl">
              What students say about us
            </h2>
            <p className="mb-7 text-base leading-7 text-zinc-600 sm:text-lg">
              Hear from learners who found support, confidence, and career
              direction at BrightCampus.
            </p>

            {/* Nav buttons */}
            <div className="mb-5 flex gap-3 lg:justify-end">
              <button
                onClick={() => go(page - 1)}
                disabled={page === 0}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 disabled:cursor-default disabled:opacity-30"
                aria-label="Previous"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(page + 1)}
                disabled={page >= maxPage}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 disabled:cursor-default disabled:opacity-30"
                aria-label="Next"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {Array.from({ length: maxPage + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? "w-5 bg-primary" : "w-1.5 bg-zinc-300"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right — sliding cards */}
          <div className="w-full flex-1 overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${page} * (100% + 16px)))`,
              }}
            >
              {testimonials.map((t) => (
                <article
                  key={t.name}
                  className="flex h-fit w-full flex-none flex-col gap-5 rounded-2xl border border-zinc-200 bg-slate-50 p-6 shadow-lg shadow-zinc-950/5 transition-all duration-300 hover:border-teal-200 hover:bg-white sm:gap-6 sm:px-8"
                >
                  {/* Person */}
                  <div className="flex items-center gap-3">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white"
                    />
                    <div>
                      <p className="text-medium font-semibold text-zinc-950">
                        {t.name}
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-500">{t.role}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-base ${i < t.star ? "text-amber-400" : "text-zinc-300"}`}
                      >
                        <StarIcon fill="currentColor" className="h-4 w-4" />
                      </span>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="flex-1 text-base leading-7 text-zinc-600">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
