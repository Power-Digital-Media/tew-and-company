import { MapPin, Phone, Hexagon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-2.5">
              <Hexagon className="text-gold" size={24} strokeWidth={1.8} />
              <span className="text-lg font-bold tracking-tight">
                Tew &amp; Company, P.A.
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-light">
              Certified Public Accountants serving Jackson, Flowood, and the
              greater Mississippi area with trusted tax and financial advisory
              services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-light">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white transition-colors"
                >
                  Tax Services
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  className="hover:text-white transition-colors"
                >
                  Business Advisory
                </a>
              </li>
              <li>
                <a
                  href="#portal"
                  className="hover:text-white transition-colors"
                >
                  Client Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-light">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  130 Riverview Drive, Suite E
                  <br />
                  Flowood, MS 39232
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-gold" />
                <a
                  href="tel:6014203070"
                  className="hover:text-white transition-colors"
                >
                  (601) 420-3070
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p className="text-xs text-slate-light">
              &copy; {new Date().getFullYear()} Tew &amp; Company, P.A. All
              rights reserved.
            </p>
            <p className="text-xs text-slate-light/60">
              Designed &amp; Engineered by <a href="https://powerdigitalmedia.org" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Power Digital Media</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
