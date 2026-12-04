import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import PhotoStrip from "@/components/PhotoStrip";
import { MAP_EMBED, MAPS_LINK, QAF_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="bg-gradient-to-br from-cream via-[#ECF3EA] to-[#DFEBDC] py-20 md:py-28 text-center relative overflow-hidden">
        <div className="absolute top-[-50%] right-[-20%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(47,122,93,0.08)_0%,transparent_70%)] rounded-full" />
        <div className="absolute bottom-[-30%] left-[-10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(30,77,92,0.05)_0%,transparent_70%)] rounded-full" />
        <div className="max-w-4xl mx-auto px-6 relative">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-5 text-text">
            <span className="block font-[var(--font-inter)] text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-orange-dark mb-4">
              Islamic School in Ottawa &middot; Preschool, JK &amp; SK
            </span>
            Where Faith, Language, and Learning Take Root.
          </h1>
          <p className="text-text-light text-lg md:text-xl max-w-2xl mx-auto mb-9 leading-relaxed">
            Rooted Faith Islamic Academy is an Islamic preschool and
            kindergarten in Ottawa for children ages 2.5 to 5, blending the Ontario curriculum with
            Montessori-inspired learning, daily Arabic, and a joyful Islamic
            environment.
          </p>
          <p className="mb-9 -mt-4">
            <Link
              href="/islamic-preschool-ottawa"
              className="inline-block bg-green/10 text-green font-semibold text-sm px-4 py-2 rounded-full hover:bg-green/20 transition-colors"
            >
              Preschool for ages 2.5&ndash;4 &middot; spaces available now &rarr;
            </Link>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/inquiry"
              className="bg-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-dark transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              Book a Tour &rarr;
            </Link>
            <Link
              href="/program"
              className="border-2 border-orange text-orange-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange hover:text-white transition-all hover:-translate-y-0.5"
            >
              See Our Program
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SCHOOL PHOTOS (carousel) ===== */}
      <PhotoStrip />

      {/* ===== THE DIFFERENCE ===== */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              The Rooted Faith Difference
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              Three pillars shape every day in our classroom.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-card-line">
            {[
              {
                icon: "\u262A",
                color: "bg-red/10 text-red",
                title: "Faith at the Center",
                text: "Mornings begin with duas, days unfold with adab, and children hear the Quran as naturally as they hear their teacher\u2019s voice. Islam isn\u2019t a subject here; it\u2019s the air we breathe.",
              },
              {
                icon: "\u270E",
                color: "bg-orange/10 text-orange",
                title: "Montessori-Inspired Learning",
                text: "We combine Ontario\u2019s Kindergarten Program with Montessori-inspired materials and practices: purposeful activities, mixed-age work, and respect for each child\u2019s pace.",
              },
              {
                icon: "\u0639",
                color: "bg-green/10 text-green",
                title: "Arabic as a Living Language",
                text: "Arabic is spoken daily in our classroom, in songs, stories, play, and transitions. Children absorb the language naturally, whether from Arabic-speaking homes or not.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-warm-white rounded-lg p-8 border border-card-line transition-colors hover:border-orange"
              >
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center text-2xl mb-5 ${card.color}`}
                >
                  {card.icon}
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-text-light leading-relaxed text-[0.95rem]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROGRAM AT A GLANCE ===== */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8 text-center">
            Our Program at a Glance
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <Image src="/gallery/IMG_1798.jpg" alt="Child painting during art time" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="space-y-6">
              <div className="bg-warm-white rounded-lg p-7 border border-card-line">
                <p className="text-xs font-semibold uppercase tracking-wide text-green mb-1">
                  Spaces available now
                </p>
                <h3 className="font-heading text-2xl font-bold mb-3 text-orange-dark">
                  Preschool (Ages 2.5&ndash;4)
                </h3>
                <p className="text-text-light leading-relaxed mb-5">
                  A warm, full-day Islamic preschool where little ones learn
                  their first duas, hear Arabic every day, and grow through
                  play, 9:00 AM to 4:00 PM.
                </p>
                <Link
                  href="/islamic-preschool-ottawa"
                  className="inline-block bg-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-dark transition-all hover:-translate-y-0.5"
                >
                  Islamic Preschool &rarr;
                </Link>
              </div>
              <div className="bg-warm-white rounded-lg p-7 border border-card-line">
                <h3 className="font-heading text-2xl font-bold mb-3 text-orange-dark">
                  Junior &amp; Senior Kindergarten (Ages 4&ndash;5)
                </h3>
                <p className="text-text-light leading-relaxed mb-5">
                  A full-day Islamic kindergarten blending Ontario&rsquo;s
                  curriculum with Montessori-inspired practice, daily Arabic,
                  and Islamic values, ready for Grade 1 in any Ontario school.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/islamic-kindergarten-ottawa"
                    className="inline-block bg-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-dark transition-all hover:-translate-y-0.5"
                  >
                    Islamic Kindergarten &rarr;
                  </Link>
                  <Link
                    href="/arabic-kindergarten-ottawa"
                    className="inline-block border-2 border-orange text-orange-dark px-6 py-2 rounded-lg font-semibold hover:bg-orange hover:text-white transition-all"
                  >
                    Arabic Immersion
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY ROOTED FAITH ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-12">
            Why Rooted Faith
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-10">
            {[
              {
                title: "Small, nurturing classrooms",
                text: "A low student-to-teacher ratio means your child is seen, known, and supported every day.",
              },
              {
                title: "Muslim educators",
                text: "Children learn from Muslim teachers who model the duas, adab, and Arabic they teach.",
              },
              {
                title: "Arabic-rich, not Arabic-required",
                text: "Your family does not need to speak Arabic at home. Our environment does the teaching.",
              },
              {
                title: "Ready for Grade 1 and beyond",
                text: "Our program follows Ontario\u2019s Kindergarten Program, so children are prepared for Grade 1 in any school.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-warm-white rounded-lg p-7 border border-card-line"
              >
                <h3 className="font-heading text-lg font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-text-light text-[0.93rem] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== A DAY ===== */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-10">
            A Day at Rooted Faith
          </h2>
          <div className="overflow-x-auto rounded-lg border border-card-line">
            <table className="w-full bg-white">
              <thead className="bg-orange text-white">
                <tr>
                  <th className="py-4 px-6 text-left font-semibold text-sm">
                    Time
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-sm">
                    What&rsquo;s Happening
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["8:45 - 9:00 AM", "Drop-off, warm greeting in Arabic, settling into the classroom"],
                  ["9:00 - 9:20 AM", "Morning circle: duas, calendar, weather, a short surah, and the day\u2019s theme"],
                  ["9:20 - 11:00 AM", "Work cycle: Montessori-inspired activities alongside Ontario curriculum learning"],
                  ["11:00 - 11:30 AM", "Outdoor play, movement, fresh air, and free play"],
                  ["11:30 - 12:15 PM", "Lunch: Bismillah, conversation in Arabic, adab of eating"],
                  ["12:15 - 1:30 PM", "Quiet time: rest, stories, individual work for non-nappers"],
                  ["1:30 - 2:15 PM", "Arabic lesson or Islamic Studies (alternates)"],
                  ["2:15 - 3:45 PM", "Art, music, science exploration, outdoor play, or small-group enrichment"],
                  ["3:45 - 4:15 PM", "Closing circle, dua, and pick-up"],
                ].map(([time, desc], i) => (
                  <tr key={i} className="border-b border-card-line last:border-0 hover:bg-orange/[0.03]">
                    <td className="py-3.5 px-6 font-semibold text-orange-dark whitespace-nowrap text-sm">
                      {time}
                    </td>
                    <td className="py-3.5 px-6 text-text-light text-sm">
                      {desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== CLASSDOJO / STAY CONNECTED ===== */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5">
                Stay Connected with ClassDojo
              </h2>
              <p className="text-text-light leading-relaxed mb-4">
                At Rooted Faith, we believe parents should be part of their child&rsquo;s
                learning journey every step of the way. Through ClassDojo, our
                parent communication platform, you&rsquo;ll receive:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Daily photos and videos from the classroom",
                  "Updates on your child\u2019s academic progress and milestones",
                  "Direct messaging with your child\u2019s teacher",
                  "Weekly classroom stories and highlights",
                  "Important announcements and reminders",
                ].map((item, i) => (
                  <li key={i} className="pl-6 relative text-text-light text-[0.93rem] before:content-['\2713'] before:absolute before:left-0 before:text-green before:font-bold">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-text-light text-sm">
                Every parent gets their own ClassDojo account so you never miss a
                moment of your child&rsquo;s growth.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image src="/gallery/IMG_1803.jpg" alt="Classroom learning activity" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image src="/gallery/IMG_1806.jpg" alt="Children during group time" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image src="/gallery/IMG_1802.jpg" alt="Art project in progress" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image src="/gallery/IMG_1807.jpg" alt="Children reading together" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
            Life at Rooted Faith
          </h2>
          <p className="text-text-light text-center mb-10 text-lg">
            A glimpse into our classroom, outdoor play, and hands-on learning.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { src: "/gallery/IMG_1817.jpg", alt: "Parachute play outdoors" },
              { src: "/gallery/IMG_1796.jpg", alt: "Outdoor exploration in snow" },
              { src: "/gallery/IMG_1811.jpg", alt: "Winter outdoor play" },
              { src: "/gallery/IMG_1804.jpg", alt: "Learning through play" },
              { src: "/gallery/IMG_1808.jpg", alt: "Creative activities" },
              { src: "/gallery/IMG_1816.jpg", alt: "Group activity outdoors" },
              { src: "/gallery/IMG_1799.jpg", alt: "Classroom exploration" },
              { src: "/gallery/IMG_1813.jpg", alt: "Winter fun outdoors" },
            ].map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden transition-colors hover:border-orange">
                <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AT A GLANCE ===== */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-12">
            At a Glance
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-10">
            {[
              { stat: "2.5\u20135", label: "Ages: preschool, JK and SK" },
              { stat: "9\u20134", label: "Full day, Monday to Friday" },
              { stat: "$690", label: "Monthly tuition, all three programs" },
              { stat: "3", label: "Languages in daily use" },
            ].map((s, i) => (
              <div
                key={i}
                className="text-center px-6 lg:border-l lg:border-card-line lg:first:border-l-0"
              >
                <div className="font-heading text-5xl font-bold text-orange-dark mb-3">
                  {s.stat}
                </div>
                <p className="text-text-light text-sm max-w-[190px] mx-auto">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PARENT GUIDES ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
            Guides for Ottawa Muslim Families
          </h2>
          <p className="text-text-light text-center mb-12 max-w-2xl mx-auto">
            Comparing Islamic schools in Ottawa, looking for a Muslim daycare,
            or planning JK? Start with our honest, regularly updated guides.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                href: "/blog/islamic-schools-in-ottawa-guide",
                title: "Islamic Schools in Ottawa: Full List & Comparison",
                text: "Every full-time Islamic school, kindergarten, and weekend program in Ottawa, side by side.",
              },
              {
                href: "/blog/islamic-schools-near-me-ottawa",
                title: "Islamic Schools Near Me: Ottawa by Neighbourhood",
                text: "Barrhaven, Kanata, Nepean, Orléans, and more: what is close to home in each part of the city.",
              },
              {
                href: "/blog/daycare-vs-preschool-vs-kindergarten-ontario",
                title: "Daycare vs. Preschool vs. Kindergarten in Ontario",
                text: "What each option means for a 2.5- to 5-year-old, and how to choose.",
              },
              {
                href: "/blog/muslim-daycare-ottawa-guide",
                title: "Islamic Daycare & Preschool in Ottawa",
                text: "Halal food, duas, Arabic, and licensing: what to check, and when a kindergarten fits better.",
              },
              {
                href: "/blog/ottawa-islamic-school-fees-explained",
                title: "Ottawa Islamic School Fees 2026/27",
                text: "How tuition, registration, and resource fees work, with our full price list.",
              },
              {
                href: "/blog/junior-kindergarten-ottawa-guide",
                title: "Junior Kindergarten in Ottawa: 2027 Guide",
                text: "Age cutoffs, registration dates, and public vs. private options for JK.",
              },
            ].map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="bg-warm-white rounded-lg p-7 border border-card-line transition-colors hover:border-orange group"
              >
                <h3 className="font-heading text-lg font-bold mb-2 group-hover:text-orange-dark">
                  {g.title}
                </h3>
                <p className="text-text-light text-[0.93rem] leading-relaxed">
                  {g.text}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VISIT US / MAP ===== */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
            Come Visit Us
          </h2>
          <p className="text-text-light text-center mb-10 max-w-xl mx-auto">
            Rooted Faith Islamic Academy &mdash; 900 Dynes Rd, Ottawa, ON K2C 3L6
          </p>
          <div className="rounded-lg overflow-hidden border border-card-line">
            <iframe
              src={MAP_EMBED}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="900 Dynes Rd on Google Maps"
            />
          </div>
          <div className="text-center mt-6">
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-dark font-medium hover:underline"
            >
              Open in Google Maps &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* ===== AFTERSCHOOL (QAF) ===== */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-orange-dark mb-3">
            For older brothers and sisters
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
            Afterschool Program
          </h2>
          <p className="text-text-light text-center mb-10 max-w-2xl mx-auto">
            Delivered by our partner, QAF Islamic Academy, in the same building
            at 900 Dynes Rd.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-warm-white rounded-lg p-7 border border-card-line">
              <h3 className="font-heading text-xl font-bold mb-2">Sunday Camp &middot; Ages 8&ndash;15</h3>
              <p className="text-text-light text-[0.95rem] leading-relaxed">
                Sundays, 11 AM to 3 PM: Quran, Arabic reading and writing,
                math and STEM, and soccer. $190 a month.
              </p>
            </div>
            <div className="bg-warm-white rounded-lg p-7 border border-card-line">
              <h3 className="font-heading text-xl font-bold mb-2">Tuesday Program &middot; Ages 9&ndash;13</h3>
              <p className="text-text-light text-[0.95rem] leading-relaxed">
                Tuesdays, 6:00 to 8:30 PM: Quran, Tajweed and Sira. Currently
                full, with a waitlist open.
              </p>
            </div>
          </div>
          <div className="text-center mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/afterschool-program"
              className="inline-block bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-dark transition-all hover:-translate-y-0.5"
            >
              About the Afterschool Program &rarr;
            </Link>
            <a
              href={QAF_URL}
              className="inline-block border-2 border-orange text-orange-dark px-6 py-2.5 rounded-lg font-semibold hover:bg-orange hover:text-white transition-all"
            >
              Visit qafschool.com
            </a>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="bg-gradient-to-r from-orange to-red py-16 text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">
            See our classroom for yourself.
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
            The best way to get to know Rooted Faith is to walk through the
            classroom and meet our teachers. Book a tour and we&rsquo;ll be
            in touch.
          </p>
          <Link
            href="/inquiry"
            className="inline-block bg-white text-orange-dark px-8 py-4 rounded-lg font-bold text-lg hover:bg-cream transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Book a Tour &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
