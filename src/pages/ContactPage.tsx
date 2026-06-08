import { useState } from 'react';
import type { FormEvent } from 'react';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Foxlane Homes to learn more about luxury custom homes and communities in Philadelphia, Pittsburgh, Delaware, and beyond."
        path="/contact"
      />
      <PageHero
        title="Contact Us"
        description="We're here to answer your questions and help you find the perfect Foxlane community for your story."
        compact
      />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-foxlane-charcoal">Get in Touch</h2>
            <div className="mt-8 space-y-6 text-lg text-foxlane-gray">
              <p>
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foxlane-charcoal">
                  Phone
                </span>
                <a href={`tel:${site.phoneTel}`} className="hover:text-foxlane-orange">
                  {site.phone}
                </a>
              </p>
              <p>
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foxlane-charcoal">
                  Email
                </span>
                <a href={`mailto:${site.email}`} className="hover:text-foxlane-orange">
                  {site.email}
                </a>
              </p>
              <p>
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foxlane-charcoal">
                  Headquarters
                </span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="rounded-sm border border-foxlane-orange/30 bg-foxlane-cream p-8">
                <h3 className="text-2xl">Message Sent</h3>
                <p className="mt-3 text-foxlane-gray">
                  Thank you for reaching out. We&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-first" className="form-label">
                      First Name *
                    </label>
                    <input id="contact-first" required className="form-input" />
                  </div>
                  <div>
                    <label htmlFor="contact-last" className="form-label">
                      Last Name *
                    </label>
                    <input id="contact-last" required className="form-input" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="form-label">
                    Email *
                  </label>
                  <input id="contact-email" type="email" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="form-label">
                    Message *
                  </label>
                  <textarea id="contact-message" required rows={5} className="form-input" />
                </div>
                <Button type="submit" variant="secondary">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
