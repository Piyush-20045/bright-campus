import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  GraduationCap,
  Microscope,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const programmes = [
  {
    title: "Undergraduate",
    image: "/hero/1.avif",
    color: "from-blue-700 to-teal-600",
    icon: GraduationCap,
    description: "Build strong foundations with practical degree programmes.",
  },
  {
    title: "Postgraduate",
    image: "/hero/2.avif",
    color: "from-teal-600 to-blue-700",
    icon: Briefcase,
    description: "Advance your career with focused and industry-linked study.",
  },
  {
    title: "Doctoral",
    image: "/hero/3.avif",
    color: "from-blue-800 to-blue-600",
    icon: Microscope,
    description: "Work on research problems with guidance from expert faculty.",
  },
  {
    title: "Certificate Courses",
    image: "/hero/1.avif",
    color: "from-teal-500 to-sky-600",
    icon: Code2,
    description: "Learn job-ready skills through short professional courses.",
  },
];

export default function ProgrammesSection() {
  return (
    <section id="programmes" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-600">
            Programmes
          </p>
          <h2 className="text-3xl font-bold text-zinc-950 sm:text-4xl">
            Choose the path that matches your ambition.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            Explore simple, flexible study options designed for students who
            want strong academics and practical career outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((programme) => {
            const Icon = programme.icon;

            return (
              <div
                key={programme.title}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg shadow-zinc-950/5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-4/3">
                  <Image
                    src={programme.image}
                    alt={programme.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={`bg-linear-to-r ${programme.color} p-5 text-white`}
                >
                  <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold">{programme.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/85">
                    {programme.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild className="h-11 rounded-lg px-5 shadow-sm">
            <Link href="#admission">
              Start Admission
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
