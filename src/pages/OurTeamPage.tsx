import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { images } from '@/data/site';

const teamMembers = [
  {
    name: 'Leadership Team',
    role: 'Executive Leadership',
    bio: 'Guiding Foxlane\'s vision with decades of combined experience in luxury home building and community development.',
  },
  {
    name: 'Sales & Design',
    role: 'Client Experience',
    bio: 'Partnering with you from first visit through final selections to ensure every detail reflects your lifestyle.',
  },
  {
    name: 'Construction',
    role: 'Build Excellence',
    bio: 'Delivering uncompromised attention to quality, craftsmanship, and timeline from foundation to final walkthrough.',
  },
];

export function OurTeamPage() {
  return (
    <>
      <Seo
        title="Our Team"
        description="Meet the dedicated Foxlane Homes team committed to building high-quality homes with uncompromised attention from start to finish."
        path="/our-team"
        image={images.team}
      />
      <PageHero
        title="Our Team"
        description="Building a high-quality home needs uncompromised attention from start to finish. Meet the people behind every Foxlane home."
        image={images.team}
        imageAlt="Foxlane Homes team"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-sm border border-foxlane-charcoal/10 bg-white"
            >
              <div className="aspect-[4/3] bg-foxlane-slate/20">
                <img
                  src={images.team}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foxlane-orange">
                  {member.role}
                </p>
                <h2 className="mt-2 text-2xl text-foxlane-charcoal">{member.name}</h2>
                <p className="mt-3 leading-relaxed text-foxlane-gray">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
