const features = [
  "NEP 2020 and UGC aligned programmes",
  "Faculty with industry and academic experience",
  "Hands-on learning through real projects",
  "Collaborations for internships and student exchange",
  "Modern labs, library, and digital learning support",
  "Career guidance and placement preparation",
  "Capstone projects built into the curriculum",
  "Student clubs, events, and leadership activities",
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-600">
            Features
          </p>
          <h2 className="text-3xl font-bold text-zinc-950 sm:text-4xl">
            BrightCampus salient features
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            Simple, practical, and student-focused advantages that make the
            BrightCampus learning experience strong.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-blue-200 bg-white p-6 shadow-lg shadow-zinc-950/5 sm:p-8">
          <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm leading-7 text-zinc-700 sm:text-base">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
