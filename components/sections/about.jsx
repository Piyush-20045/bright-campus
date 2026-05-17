"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Play } from "lucide-react";

const highlights = [
  "Industry-ready programmes",
  "Modern campus facilities",
  "Strong placement support",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-600">
            About BrightCampus
          </p>

          <h2 className="max-w-xl text-3xl font-bold leading-tight text-zinc-950 sm:text-4xl">
            Welcome to a university built for modern learning.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600">
            BrightCampus is a career-focused university where students learn
            through practical projects, expert faculty guidance, and a lively
            campus community. Our goal is simple: help every student grow with
            confidence and real-world skills.
          </p>

          <div className="mt-6 space-y-3">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-zinc-700">
                <CheckCircle className="size-5 text-teal-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <Button asChild className="mt-8 h-11 rounded-lg px-5 shadow-sm">
            <Link href="#programmes">
              View Programmes
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <VideoCard
            image="/about/campus.avif"
            title="Campus Life"
            description="Explore student clubs, events, and learning spaces."
            videoUrl="https://www.youtube.com/embed/P5sIw2tbjYQ?si=e57gknzCCvVw2g1O"
          />
          <VideoCard
            image="/about/student-success.avif"
            title="Student Success"
            description="See how mentorship supports career growth."
            videoUrl="https://www.youtube.com/embed/QuRupPh1kAU?si=3b5OS10oLzfWLBHX"
            className="sm:mt-10"
          />
        </div>
      </div>
    </section>
  );
}

function VideoCard({ image, title, description, videoUrl, className = "" }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeUrl = `${videoUrl}&autoplay=1`;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg shadow-zinc-950/5 ${className}`}
    >
      <div className="relative aspect-4/3">
        {isPlaying ? (
          <iframe
            src={iframeUrl}
            title={title}
            className="h-full w-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950/60 via-zinc-950/10 to-transparent" />
            <button
              type="button"
              aria-label={`Play ${title} video`}
              className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-lg transition hover:scale-105"
              onClick={() => setIsPlaying(true)}
            >
              <Play className="ml-1 size-6 fill-current" />
            </button>
          </>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>
      </div>
    </div>
  );
}
