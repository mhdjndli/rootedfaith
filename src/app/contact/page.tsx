import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { MAP_EMBED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us · Islamic School in Ottawa",
  description:
    "Contact Rooted Faith Islamic Academy: 900 Dynes Rd, Ottawa, ON K2C 3L6 · +1 613 213 5227 · rootedfaithia@hotmail.com. Submit an inquiry or ask us anything about our Islamic preschool and JK & SK.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-cream via-[#ECF3EA] to-[#DFEBDC] py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-5 text-text">
            Get in Touch
          </h1>
          <p className="text-text-light text-lg max-w-2xl mx-auto">
            We&rsquo;d love to hear from you. Share your details below and
            we&rsquo;ll be in touch within two business days.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-warm-white rounded-lg p-6 border border-card-line">
                <h3 className="font-heading text-lg font-bold text-orange-dark mb-3">
                  Email
                </h3>
                <div className="text-text-light text-[0.93rem] space-y-1">
                  <p>
                    <a
                      href="mailto:rootedfaithia@hotmail.com"
                      className="text-orange-dark hover:underline font-medium"
                    >
                      rootedfaithia@hotmail.com
                    </a>
                  </p>
                  <p>Office hours: Monday&ndash;Friday, 8:30 AM &ndash; 4:00 PM</p>
                </div>
              </div>

              <div className="bg-warm-white rounded-lg p-6 border border-card-line">
                <h3 className="font-heading text-lg font-bold text-orange-dark mb-3">
                  Phone
                </h3>
                <div className="text-text-light text-[0.93rem]">
                  <p>
                    <a
                      href="tel:+16132135227"
                      className="text-orange-dark hover:underline font-medium"
                    >
                      +1 613 213 5227
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-warm-white rounded-lg p-6 border border-card-line">
                <h3 className="font-heading text-lg font-bold text-orange-dark mb-3">
                  Visit Us
                </h3>
                <div className="text-text-light text-[0.93rem] space-y-1">
                  <p>900 Dynes Rd</p>
                  <p>Ottawa, ON K2C 3L6</p>
                </div>
              </div>

              <div className="bg-warm-white rounded-lg p-6 border border-card-line">
                <h3 className="font-heading text-lg font-bold text-orange-dark mb-3">
                  Afterschool Program
                </h3>
                <p className="text-text-light text-[0.93rem]">
                  Asking about Sunday Camp or the Tuesday program for older
                  children? Those are run by our partner, QAF Islamic Academy.
                  See the{" "}
                  <Link href="/afterschool-program" className="text-orange-dark hover:underline font-medium">
                    afterschool program
                  </Link>
                  .
                </p>
              </div>

              {/* Map */}
              <div className="rounded-lg overflow-hidden border border-card-line">
                <iframe
                  src={MAP_EMBED}
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="900 Dynes Rd on Google Maps"
                />
              </div>
            </div>

            {/* Inquiry Form */}
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">
                Submit an Inquiry
              </h2>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
