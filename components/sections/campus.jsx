"use client";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { campusImages, facilities } from "@/constants/campus";

export default function CampusSection() {
  const [currentImage, setCurrentImage] = useState(0);

  function showPreviousImage() {
    setCurrentImage((current) =>
      current === 0 ? campusImages.length - 1 : current - 1,
    );
  }

  function showNextImage() {
    setCurrentImage((current) =>
      current === campusImages.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <section id="campus" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-600">
            Campus
          </p>
          <h2 className="text-3xl font-bold text-zinc-950 sm:text-4xl">
            A campus made for learning and growth
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            BrightCampus gives students modern classrooms, practical labs, and
            friendly spaces where learning feels active and connected.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-950/10">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentImage * 100}%)` }}
            >
              {campusImages.map((image, index) => (
                <div
                  key={image.title}
                  className="relative aspect-video w-full flex-none"
                >
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-zinc-950/60 to-transparent p-6 text-white">
                    <h3 className="text-2xl font-semibold">{image.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
                      {image.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-black/15 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-black/15 to-transparent" />
            <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm">
              {currentImage + 1} / {campusImages.length}
            </div>

            <button
              type="button"
              aria-label="Previous campus image"
              onClick={showPreviousImage}
              className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg transition hover:bg-teal-50 hover:text-teal-700"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Next campus image"
              onClick={showNextImage}
              className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg transition hover:bg-teal-50 hover:text-teal-700"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {campusImages.map((image, index) => (
              <button
                key={image.title}
                type="button"
                aria-label={`Show ${image.title}`}
                onClick={() => setCurrentImage(index)}
                className={`h-2 rounded-full transition-all ${
                  currentImage === index ? "w-8 bg-primary" : "w-2 bg-zinc-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
            >
              <img
                width={100}
                height={100}
                src={item.icon}
                alt={item.title}
                className="mx-auto size-14"
              />
              <p className="mt-3 text-sm font-medium text-zinc-700">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
