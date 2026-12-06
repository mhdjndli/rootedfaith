import Link from "next/link";
import Logo from "@/components/Logo";

const linkClass = "text-sm text-white/60 hover:text-white transition-colors";

export default function Footer() {
  return (
    <footer className="bg-[#17302A] text-white/80 pt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo light />
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Islamic Preschool &amp; Kindergarten &middot; Ottawa
            </p>
            <div className="mt-4 text-sm text-white/60">
              <p>900 Dynes Rd</p>
              <p>Ottawa, ON K2C 3L6</p>
              <p className="mt-2">
                <a href="mailto:rootedfaithia@hotmail.com" className="hover:text-white transition-colors">
                  rootedfaithia@hotmail.com
                </a>
              </p>
              <p>
                <a href="tel:+16132135227" className="hover:text-white transition-colors">
                  +1 613 213 5227
                </a>
              </p>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-4">
              Programs
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/islamic-preschool-ottawa", label: "Islamic Preschool (2.5–4)" },
                { href: "/islamic-kindergarten-ottawa", label: "Islamic Kindergarten (4–5)" },
                { href: "/program", label: "JK/SK Program" },
                { href: "/arabic-kindergarten-ottawa", label: "Arabic Immersion" },
                { href: "/afterschool-program", label: "Afterschool Program" },
                { href: "/admissions", label: "Admissions & Tuition" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Families */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-4">
              For Families
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/parents", label: "Parent Resources" },
                { href: "/faq", label: "FAQ" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/inquiry" className={linkClass}>
                  Book a Tour
                </Link>
              </li>
              <li>
                <a href="mailto:rootedfaithia@hotmail.com" className={linkClass}>
                  rootedfaithia@hotmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/16132135227" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/50">
              Afterschool programs for older children are delivered by our
              partner,{" "}
              <a href="https://qafschool.com" className="underline hover:text-white">
                QAF Islamic Academy
              </a>
              .
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>&copy; 2026 Rooted Faith Islamic Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
