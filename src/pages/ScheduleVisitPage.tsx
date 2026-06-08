import { useState } from 'react';
import type { FormEvent } from 'react';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { AnimateIn } from '@/components/motion/AnimateIn';
import { images, site } from '@/data/site';

export function ScheduleVisitPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Seo
        title="Schedule a Visit"
        description="Schedule a visit to a Foxlane model home and start your home building story today."
        path="/schedule-a-visit"
        image={images.hero}
      />
      <PageHero
        title="Start Your Story Today"
        description="Tour a model home, explore our communities, and discover how Foxlane makes home building guided, rewarding, and personal."
        image={images.hero}
        imageAlt="Foxlane luxury home exterior"
      />

      <section className="section-padding">
        <div className="container-luxury">
        <div className="grid gap-16 lg:grid-cols-[1fr_420px]">
          <AnimateIn variant="fadeUp">
          <div>
            {submitted ? (
              <div className="rounded-sm border border-foxlane-orange/25 bg-foxlane-cream p-10 shadow-luxury">
                <h2 className="text-3xl text-foxlane-charcoal">Thank You</h2>
                <p className="mt-4 text-lg text-foxlane-gray">
                  Your visit request has been received. A member of our team will
                  contact you shortly to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <h2 className="sr-only">Schedule a visit form</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="form-label">
                      First Name <span aria-hidden="true">*</span>
                    </label>
                    <input id="firstName" name="firstName" required className="form-input" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="form-label">
                      Last Name <span aria-hidden="true">*</span>
                    </label>
                    <input id="lastName" name="lastName" required className="form-input" />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="form-label">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" className="form-input" />
                  </div>
                </div>
                <div>
                  <label htmlFor="community" className="form-label">
                    Community of Interest
                  </label>
                  <select id="community" name="community" className="form-input">
                    <option value="">Select a community</option>
                    <option value="philadelphia">Philadelphia Metro</option>
                    <option value="pittsburgh">Pittsburgh</option>
                    <option value="delaware">Coastal Delaware</option>
                    <option value="state-college">State College</option>
                    <option value="indianapolis">Indianapolis</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea id="message" name="message" rows={5} className="form-input" />
                </div>
                <label className="flex items-start gap-3 text-sm text-foxlane-gray">
                  <input type="checkbox" name="consent" defaultChecked className="mt-1" />
                  <span>
                    Yes, please text me updates. Message and data rates may apply.
                    Reply STOP to opt out.
                  </span>
                </label>
                <Button type="submit" variant="secondary">
                  Submit Request
                </Button>
              </form>
            )}
          </div>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.1}>
          <aside className="space-y-8">
            <div className="rounded-sm bg-foxlane-cream p-8 shadow-luxury">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-foxlane-charcoal">
                Visit Hours
              </h3>
              <p className="mt-4 text-foxlane-gray">
                Monday – Sunday
                <br />
                9:00 AM – 5:00 PM
              </p>
            </div>
            <div className="rounded-sm bg-foxlane-charcoal p-8 text-white shadow-luxury-lg">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.15em]">
                Contact
              </h3>
              <p className="mt-4 text-white/80">
                <a href={`tel:${site.phoneTel}`} className="hover:text-foxlane-orange">
                  {site.phone}
                </a>
                <br />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-foxlane-orange"
                >
                  {site.email}
                </a>
              </p>
              <p className="mt-4 text-sm text-white/60">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
            </div>
          </aside>
          </AnimateIn>
        </div>
        </div>
      </section>
    </>
  );
}
