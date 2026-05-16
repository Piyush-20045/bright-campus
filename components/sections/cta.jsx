import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section id="admission" className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-br from-gray-200 via-blue-600 to-teal-600 px-6 py-14 text-center text-white shadow-2xl shadow-blue-900/20 sm:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-100">
          Admissions Open
        </p>

        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
          Ready to begin your BrightCampus journey?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
          Apply today or talk to our admission team to choose the right
          programme for your goals.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            className="h-11 rounded-lg bg-white px-5 text-blue-700 shadow-sm hover:bg-blue-100!"
          >
            <Link href="#contact">
              Apply Now
              <ArrowRight className="size-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-11 rounded-lg border-white/40 bg-white/10 px-5 text-white hover:bg-white/15 hover:text-white"
          >
            <Link href="#contact">
              <Phone className="size-4" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
