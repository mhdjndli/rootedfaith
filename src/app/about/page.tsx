import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Rooted Faith Islamic Academy",
  alternates: { canonical: "/about" },
  description:
    "Meet Rooted Faith Islamic Academy, an Islamic preschool and JK/SK in Ottawa for ages 2.5–5. Learn our Montessori-inspired philosophy and how faith, Arabic and play come together.",
};

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-cream via-[#ECF3EA] to-[#DFEBDC] py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-5 text-text">
            Raising children rooted in faith, at home in Arabic, and ready for
            the world.
          </h1>
          <p className="text-text-light text-lg max-w-2xl mx-auto leading-relaxed">
            Rooted Faith Islamic Academy is an Islamic preschool and Junior and
            Senior Kindergarten in Ottawa, for families who want their
            child&rsquo;s earliest years of learning to be shaped by faith,
            language, and purposeful play.
          </p>
        </div>
      </section>

      {/* WHY WE EXIST */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold mb-6">Why Rooted Faith</h2>
          <div className="space-y-5 text-text-light leading-relaxed">
            <p>
              The name says what we care about most. The years from 2.5 to 5
              are when a child&rsquo;s roots go down: the language they hear,
              the routines they live, and the way the adults around them speak
              about Allah stay with them for life.
            </p>
            <p>
              So we built a school for exactly those years: a full-day
              preschool for ages 2.5 to 4 and Junior and Senior Kindergarten
              for ages 4 and 5, where children are surrounded by Arabic every
              day, where Islamic identity is woven into the rhythm of the
              classroom, and where learning draws on the best of modern
              pedagogy, including the Montessori method.
            </p>
            <p>
              We are intentionally small, because knowing every child by name
              is not a feature; it is the entire point.
            </p>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold mb-3">
            Our Philosophy
          </h2>
          <p className="text-orange-dark font-heading text-xl italic mb-6">
            Tarbiyah, in a prepared environment
          </p>
          <div className="space-y-5 text-text-light leading-relaxed mb-12">
            <p>
              We believe every child arrives with fitrah, a pure, natural
              disposition toward truth, beauty, and their Creator. Our job is
              not to fill a child with information but to prepare an environment
              where that fitrah can unfold.
            </p>
            <p>
              That is why our approach is Montessori-inspired. Maria
              Montessori&rsquo;s insight, that children learn best through
              purposeful, hands-on engagement with thoughtfully chosen
              materials, aligns deeply with the Islamic tradition of tarbiyah:
              the patient, holistic nurture of body, mind, heart, and soul.
            </p>
            <p>
              We say Montessori-inspired, not Montessori-pure, because we also
              teach to Ontario&rsquo;s Kindergarten Program, and we integrate
              Islamic Studies, Quran, and Arabic in ways the classical Montessori
              curriculum does not include. What we take from Montessori is the
              respect for the child, for the environment, and for the belief
              that children are not empty vessels to be filled but whole people
              to be nurtured.
            </p>
          </div>

          <h3 className="font-heading text-2xl font-bold mb-6">
            Four principles that shape every day
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                title: "Faith first",
                text: "Every routine and interaction reinforces love for Allah, the Prophet \uFDFA, and the Quran.",
              },
              {
                title: "Respect for the child",
                text: "We observe before we instruct. We guide before we correct. We never shame.",
              },
              {
                title: "Arabic as a living language",
                text: "Children hear it, speak it, sing it, and absorb it, not as a school subject but as a daily companion.",
              },
              {
                title: "Ontario-aligned rigor",
                text: "We teach to Ontario\u2019s Kindergarten Program expectations, so children are ready for Grade 1 in any Ontario school.",
              },
            ].map((v, i) => (
              <div
                key={i}
                className="bg-warm-white rounded-lg p-6 border border-card-line"
              >
                <h4 className="font-heading text-lg font-bold text-orange-dark mb-2">
                  {v.title}
                </h4>
                <p className="text-text-light text-[0.93rem] leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GRID */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">
            A Glimpse Inside Our Classroom
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                src: "/gallery/IMG_1817.jpg",
                alt: "Parachute play outdoors",
              },
              {
                src: "/gallery/IMG_1812.jpg",
                alt: "Winter exploration",
              },
              {
                src: "/gallery/IMG_1804.jpg",
                alt: "Hands-on learning",
              },
            ].map((photo, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-lg overflow-hidden border border-card-line"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold mb-6">
            Our Facility
          </h2>
          <p className="text-text-light leading-relaxed mb-4">
            Our classroom is designed for young children, with child-sized
            furniture, materials within reach, natural light, and clear zones
            for quiet work, circle time, and movement.
          </p>
          <p className="text-text-light leading-relaxed mb-4">
            Our outdoor play area is fenced, age-appropriate, and supervised at
            all times. Rooted Faith is a nut-free facility and all food must be halal.
          </p>
          <p className="text-text-light leading-relaxed">
            Parents stay connected to their child&rsquo;s day through ClassDojo,
            where they receive photos, videos, and progress updates directly
            from our educators.
          </p>
        </div>
      </section>

      {/* PARTNER */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
            Our partner for older children
          </h2>
          <p className="text-text-light leading-relaxed">
            Rooted Faith focuses on ages 2.5 to 5. For school-age brothers and
            sisters, our partner QAF Islamic Academy runs Sunday Camp (ages 8
            to 15) and a Tuesday evening Quran program (ages 9 to 13) in the
            same building. See our{" "}
            <Link href="/afterschool-program" className="text-orange-dark font-medium hover:underline">
              afterschool program
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange to-red py-16 text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold mb-4 text-white">
            Now that you know us, come meet us.
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Submit an inquiry and we&rsquo;ll reach out to schedule a tour so
            you can see whether Rooted Faith feels like the right first school
            for your child.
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
