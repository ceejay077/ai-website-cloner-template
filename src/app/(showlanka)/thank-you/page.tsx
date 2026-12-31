import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { Editable } from "@/components/sites/showlanka/editable";
import { ENQUIRY_EMAIL } from "@/components/sites/showlanka/enquiry";
import { ThankYouConversion } from "@/components/sites/showlanka/thank-you-conversion";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/thank-you", undefined, { robots: { index: false, follow: false } });

const steps = ["review", "contact", "tailor"];

export default function ThankYouPage() {
  return (
    <>
      <ThankYouConversion />
      <section className="thank-you">
        <div className="container">
          <div className="thank-you__card">
            <CheckCircle2 className="thank-you__icon" aria-hidden="true" strokeWidth={1.5} />
            <Editable id="thankyou.title" className="thank-you__title" />
            <Editable id="thankyou.lead" className="thank-you__lead" />

            <ol className="thank-you__steps">
              {steps.map((step, i) => (
                <li key={step}>
                  <span className="thank-you__step-num">{i + 1}</span>
                  <div>
                    <Editable id={`thankyou.${step}.title`} />
                    <Editable id={`thankyou.${step}.text`} />
                  </div>
                </li>
              ))}
            </ol>

            <div className="thank-you__contact">
              <Editable id="thankyou.sooner" />
              <ul>
                <li>
                  <a href="tel:+94779144664">
                    <Phone aria-hidden="true" size={16} /> +94 779 144 664
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/94779144664" target="_blank" rel="noopener">
                    <MessageCircle aria-hidden="true" size={16} /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${ENQUIRY_EMAIL}`}>
                    <Mail aria-hidden="true" size={16} /> {ENQUIRY_EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            <div className="thank-you__actions">
              <Link className="common-btn" href="/">
                Return to home
              </Link>
              <Link className="thank-you__secondary" href="/sri-lanka-tours">
                Browse tours
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
