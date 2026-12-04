import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { QAF_URL, SITE_URL } from "@/lib/site";

const PATH = "/afterschool-program";

export const metadata: Metadata = {
  title: "Afterschool Program, Delivered by QAF Islamic Academy",
  description:
    "Islamic afterschool programs in Ottawa for older children, delivered by our partner QAF Islamic Academy at 900 Dynes Rd: Sunday Camp (ages 8–15) and a Tuesday Quran, Tajweed and Sira program (ages 9–13).",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Afterschool Program · Delivered by QAF Islamic Academy",
    description:
      "Sunday Camp (ages 8–15) and a Tuesday Quran program (ages 9–13) at 900 Dynes Rd, Ottawa.",
    url: PATH,
  },
};

const programs = [
  {
    name: "Sunday Camp",
    ages: "Ages 8–15",
    when: "Sundays, 11:00 AM – 3:00 PM",
    price: "$190 a month",
    status: "Enrolling now",
    points: [
      "Quran recitation and memorization",
      "Arabic reading and writing",
      "Math and STEM",
      "Soccer and active play",
    ],
    href: `${QAF_URL}/sunday-camp`,
    cta: "Sunday Camp on qafschool.com",
  },
  {
    name: "Tuesday Program",
    ages: "Ages 9–13",
    when: "Tuesdays, 6:00 – 8:30 PM",
    price: "Ask QAF for fees",
    status: "Full · waitlist open",
    points: ["Quran", "Tajweed", "Sira (the life of the Prophet ﷺ)"],
    href: `${QAF_URL}/tuesday`,
    cta: "Join the waitlist on qafschool.com",
  },
];

const faqs = [
  {
    q: "Who runs the afterschool program?",
    a: "The afterschool programs are delivered by QAF Islamic Academy, Rooted Faith's partner. Rooted Faith runs the preschool and kindergarten for ages 2.5 to 5; QAF runs Sunday Camp and the Tuesday program for older children. Both are at 900 Dynes Rd in Ottawa.",
  },
  {
    q: "How do I register?",
    a: "Registration is through QAF Islamic Academy at qafschool.com. Sunday Camp is enrolling now; the Tuesday program is currently full, and you can join its waitlist there.",
  },
  {
    q: "Is there anything for children younger than 8?",
    a: "Yes. Rooted Faith Islamic Academy runs a full-day Islamic preschool for ages 2.5 to 4 and Junior and Senior Kindergarten for ages 4 and 5, Monday to Friday from 9:00 AM to 4:00 PM.",
  },
];

export default function AfterschoolProgram() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Afterschool Program", item: `${SITE_URL}${PATH}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="bg-gradient-to-br from-cream via-[#ECF3EA] to-[#DFEBDC] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-text-light mb-6">
            <Link href="/" className="hover:text-orange-dark">Home</Link>
            <span className="mx-2 text-orange">/</span>
            <span className="text-text">Afterschool Program</span>
          </nav>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.16em] text-orange-dark mb-4">
            For older children &middot; 900 Dynes Rd
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-text leading-tight">
            Afterschool Program
          </h1>
          <p className="font-heading italic text-xl text-orange-dark mb-6">
            Delivered by QAF Islamic Academy
          </p>
          <p className="text-text-light text-lg max-w-2xl mx-auto leading-relaxed">
            Rooted Faith focuses on the early years. When children outgrow
            kindergarten, their Quran, Arabic and Islamic learning can continue
            with our partner, QAF Islamic Academy, in the same building.
          </p>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {programs.map((p) => (
            <div key={p.name} className="bg-warm-white rounded-lg p-8 border border-card-line flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wide text-green mb-2">
                {p.status}
              </p>
              <h2 className="font-heading text-2xl font-bold mb-1 text-text">{p.name}</h2>
              <p className="text-orange-dark font-semibold mb-5">{p.ages}</p>
              <dl className="text-sm text-text-light space-y-1 mb-5">
                <div><dt className="inline font-semibold text-text">When: </dt><dd className="inline">{p.when}</dd></div>
                <div><dt className="inline font-semibold text-text">Fees: </dt><dd className="inline">{p.price}</dd></div>
              </dl>
              <ul className="space-y-2 mb-8">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="pl-6 relative text-text-light before:content-['\2713'] before:absolute before:left-0 before:text-green before:font-bold"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
              <a
                href={p.href}
                className="mt-auto inline-block text-center bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-dark transition-all hover:-translate-y-0.5"
              >
                {p.cta} &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* PHOTO + PARTNER NOTE */}
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/gallery/IMG_3075.jpg"
              alt="A classroom at 900 Dynes Rd"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-4">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-text">
              One building, two schools
            </h2>
            <p className="text-text-light leading-relaxed">
              Rooted Faith Islamic Academy and QAF Islamic Academy are partner
              schools at 900 Dynes Rd, just off Prince of Wales Drive. Families
              with a little one in our preschool or kindergarten and an older
              child at Sunday Camp can do both at the same address.
            </p>
            <p className="text-text-light leading-relaxed">
              Questions about the afterschool program go to QAF directly at{" "}
              <a href={QAF_URL} className="text-orange-dark font-medium hover:underline">
                qafschool.com
              </a>
              . Questions about ages 2.5 to 5?{" "}
              <Link href="/inquiry" className="text-orange-dark font-medium hover:underline">
                Book a tour with us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-warm-white rounded-lg border border-card-line overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-4 flex justify-between items-center gap-4 hover:bg-orange/[0.03] transition-colors [&::-webkit-details-marker]:hidden">
                  <h3 className="font-semibold text-text text-[0.95rem]">{f.q}</h3>
                  <span className="text-orange transition-transform flex-shrink-0 group-open:rotate-180">&#9660;</span>
                </summary>
                <div className="px-6 pb-5 text-text-light text-[0.93rem] leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
