import type { Metadata } from "next";
import { ContactForm } from "@/components/sites/showlanka/contact-form";
import { contactPage } from "@/components/sites/showlanka/content/pages";
import { DeferredIframe } from "@/components/sites/showlanka/deferred-iframe";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <SubPageHero page="contact" hero={contactPage.hero} />
      <section className="flex subpage-content">
        <div className="container">
          <Editable id="contact.title" className="sub-page-title border-after" />
          <ContactForm />
        </div>
      </section>
      <section className="flex contact-details-section">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-8">
              <div className="map-container">
                <DeferredIframe
                  src={contactPage.map}
                  width="100%"
                  height={300}
                  style={{ border: 0 }}
                  allowFullScreen
                  title="Show Lanka Tours location on Google Maps"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <Editable id="contact.address.label" className="uppercase-subtitle" />
              <Editable id="contact.address" />
              <Editable id="contact.phone.label" className="uppercase-subtitle" />
              <Editable id="contact.phone" />
              <Editable id="contact.email.label" className="uppercase-subtitle" />
              <Editable id="contact.email" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
