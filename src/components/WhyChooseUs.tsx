import { ShieldCheck, CalendarClock, TrendingUp } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Client Portal",
    description:
      "Safely upload W-2s and financial documents directly to our encrypted, Google-backed vault. Never worry about lost email attachments again.",
  },
  {
    icon: CalendarClock,
    title: "Automated Scheduling",
    description:
      "Book your tax prep and review meetings online 24/7 without waiting on hold.",
  },
  {
    icon: TrendingUp,
    title: "Local Expertise",
    description:
      "Decades of experience helping Jackson and Flowood small businesses, nonprofits, and high-net-worth individuals thrive.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-4xl">
            Modern Accounting, Bank-Grade Security.
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-lift group rounded-xl bg-white p-8 shadow-sm border border-border"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-gold group-hover:bg-gold/10 transition-colors">
                <f.icon size={24} strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-text">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
