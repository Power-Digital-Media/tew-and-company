import { CalendarDays, CloudUpload } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-36">
      {/* Subtle grid overlay */}
      <div className="hero-pattern absolute inset-0" aria-hidden="true" />

      {/* Gradient accent */}
      <div
        className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(176,141,87,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h1 className="animate-fade-in-up text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
          Expert Tax &amp; Accounting Strategies for Mississippi Businesses and
          Individuals.
        </h1>

        <p className="animate-fade-in-up animate-delay-100 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-light sm:text-lg opacity-0">
          Serving the Jackson &amp; Flowood area. We handle the complexities of
          tax compliance, secure document management, and financial planning so
          you can focus on what matters.
        </p>

        <div className="animate-fade-in-up animate-delay-200 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center opacity-0">
          {/* Primary CTA */}
          <a
            href="#book"
            className="btn-primary inline-flex items-center gap-2.5 rounded-lg bg-gold px-7 py-3.5 text-sm font-semibold text-white shadow-lg sm:text-base"
          >
            <CalendarDays size={18} />
            Schedule Tax Review
          </a>

          {/* Secondary CTA */}
          <a
            href="#portal"
            className="btn-outline inline-flex items-center gap-2.5 rounded-lg border-2 border-white/30 px-7 py-3.5 text-sm font-semibold text-white sm:text-base"
          >
            <CloudUpload size={18} />
            Secure Document Upload
          </a>
        </div>
      </div>
    </section>
  );
}
