"use client";

import ContactHero from "./common/contact/ContactHero";
import ContactInfoCards from "./common/contact/ContactInfoCards";
import ContactForm from "./common/contact/ContactForm";
import ContactAdvantages from "./common/contact/ContactAdvantages";

interface ContactPageProps {
  title?: string;
  advantages?: string[];
}

export default function ContactPage({
  title = "Get in Touch with Us",
  advantages,
}: ContactPageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-bg-primary)" }}>
      <ContactHero title={title} />

      <ContactInfoCards />

      {/* Main Content - Form and Advantages */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Side - Contact Form */}
            <div className="order-2 lg:order-1">
              <ContactForm />
            </div>

            {/* Right Side - Advantages */}
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <ContactAdvantages advantages={advantages} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
