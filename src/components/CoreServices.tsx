import {
  FileText,
  Building2,
  BookOpen,
  Heart,
  Scale,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    name: "Individual Tax Preparation",
    description:
      "Comprehensive personal tax returns optimized for every deduction and credit you deserve.",
  },
  {
    icon: Building2,
    name: "Business Tax Returns",
    description:
      "S-Corp, C-Corp, LLC, and partnership filings handled with precision and strategic planning.",
  },
  {
    icon: BookOpen,
    name: "Monthly Bookkeeping",
    description:
      "Accurate, timely financial records so you always know where your business stands.",
  },
  {
    icon: Heart,
    name: "Nonprofit Accounting (Form 990)",
    description:
      "Specialized compliance and reporting for tax-exempt organizations of all sizes.",
  },
  {
    icon: Scale,
    name: "IRS Resolution",
    description:
      "Expert representation and negotiation for audits, liens, levies, and back taxes.",
  },
];

export default function CoreServices() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Our Services
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-4xl">
            Comprehensive Financial Solutions
          </h2>
          <p className="mt-4 text-base text-slate-text">
            From individual returns to complex business structures, we provide
            the expertise Mississippi families and businesses count on.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className="card-lift group flex items-start gap-4 rounded-xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                <s.icon size={20} strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-navy">
                  {s.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-text">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
