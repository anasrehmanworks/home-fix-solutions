import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { cityPagePath, cityPages } from "@/lib/cities";
import { getStatePage, statePagePath, statePages } from "@/lib/states";
import { createMetadata, site } from "@/lib/site";

type Props = {
  params: Promise<{ state: string }>;
};

export function generateStaticParams() {
  return statePages.map((page) => ({ state: page.stateSlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const page = getStatePage(state);
  if (!page) return {};
  return createMetadata({
    title: page.title,
    description: page.description,
    path: statePagePath(page),
    image: page.heroImage
  });
}

const statewideServices = [
  { label: "Garage Door Repair", href: "/services/garage-door-repair" },
  { label: "Air Duct Cleaning", href: "/services/air-duct-cleaning" },
  { label: "Chimney Cleaning", href: "/services/chimney-cleaning" },
  { label: "Dryer Vent Cleaning", href: "/services/dryer-vent-cleaning" },
  { label: "HVAC", href: "/services/hvac" },
  { label: "Plumbing", href: "/services/plumbing" },
  { label: "Electrical", href: "/services/electrician" },
  { label: "Locksmith", href: "/services/locksmith" },
  { label: "Roofing", href: "/services/roofing" },
  { label: "Appliance Repair", href: "/services/appliance-repair" }
];

export default async function StateServicePage({ params }: Props) {
  const { state } = await params;
  const page = getStatePage(state);
  if (!page) notFound();

  const pagePath = statePagePath(page);
  const citiesInState = cityPages.filter(
    (city) => city.stateSlug === page.stateSlug
  );

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Home Services in ${page.stateName}`,
            serviceType: "Home Services",
            provider: {
              "@type": "LocalBusiness",
              name: site.name,
              telephone: site.phone
            },
            areaServed: {
              "@type": "State",
              name: page.stateName
            },
            url: `${site.url}${pagePath}`,
            description: page.description
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: site.url
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Areas We Serve",
                item: `${site.url}/areas-we-serve`
              },
              {
                "@type": "ListItem",
                position: 3,
                name: page.stateName,
                item: `${site.url}${pagePath}`
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
              }
            }))
          }
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-night text-white">
        <Image
          src={page.heroImage}
          alt={`Home services in ${page.stateName}`}
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/82 to-night/35" />
        <div className="section-shell relative pb-14 pt-32 lg:pb-16 lg:pt-36">
          <Breadcrumbs
            dark
            items={[
              { label: "Areas We Serve", href: "/areas-we-serve" },
              { label: page.stateName }
            ]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow text-brand-ice">
              Home Services in {page.stateName}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">
              Home Services in {page.stateName}
            </h1>
            {page.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-5 text-base leading-8 text-slate-300 first:text-lg first:text-slate-200"
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="btn-primary"
                aria-label={`Call Home Fix Solution at ${site.phone}`}
              >
                <Phone size={17} />
                Call Now
                <span>{site.phone}</span>
              </a>
              <a href="#book" className="btn-ghost-light">
                Book a Service
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main content + booking */}
      <section className="bg-coal pb-16">
        <div className="section-shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <article>
            {/* Coverage */}
            <section>
              <h2 className="text-3xl font-black text-white md:text-4xl">
                Our Coverage in {page.stateName}
              </h2>
              <div className="mt-6 grid gap-5">
                {page.coverageFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-md border border-white/10 p-5"
                  >
                    <h3 className="flex items-start gap-2 font-black text-white">
                      <MapPin
                        className="mt-0.5 shrink-0 text-brand-blue"
                        size={18}
                      />
                      {fact.label}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-300">{fact.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-base leading-8 text-slate-200">
                Coverage is set by ZIP code — enter your ZIP in the booking
                form and we will confirm coverage for your exact address when
                we call you back.
              </p>
            </section>

            {/* City pages in this state */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                City Service Pages in {page.stateName}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-200">
                These dedicated city pages list the neighbourhoods and ZIP
                codes we serve in each {page.stateName} metro, the problems
                local homeowners call about, city-specific FAQs and direct
                booking.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {citiesInState.map((city) => (
                  <Link
                    key={cityPagePath(city)}
                    href={cityPagePath(city)}
                    className="group flex items-start gap-3 rounded-xl border border-white/10 bg-smoke p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                  >
                    <MapPin
                      className="mt-0.5 shrink-0 text-brand-blue"
                      size={20}
                    />
                    <span>
                      <span className="block font-bold text-white">
                        {city.serviceTitle} in {city.cityName}, {city.stateAbbr}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-slate-400">
                        {city.zipSummary}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-black text-brand-sky">
                        View page
                        <ArrowRight
                          size={14}
                          className="transition group-hover:translate-x-0.5"
                        />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Services */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                Services Available in {page.stateName}
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {statewideServices.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="flex items-start gap-3 rounded-md border border-white/10 bg-coal p-4 transition hover:border-brand-blue"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-brand-blue"
                      size={20}
                    />
                    <span className="font-semibold leading-6 text-slate-200">
                      {service.label} in {page.stateName}
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Local angle */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                {page.localHeading}
              </h2>
              {page.localParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-5 text-base leading-8 text-slate-200"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {/* Related */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                More Service Areas
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/areas-we-serve"
                  className="block rounded-xl border border-white/10 p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                >
                  <span className="flex items-start gap-2 font-bold text-slate-100">
                    <ShieldCheck
                      className="mt-0.5 shrink-0 text-brand-blue"
                      size={18}
                    />
                    All Areas We Serve
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">
                    Every state and city page in our network
                  </span>
                </Link>
                <Link
                  href="/coupons"
                  className="block rounded-xl border border-white/10 p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                >
                  <span className="flex items-start gap-2 font-bold text-slate-100">
                    <ShieldCheck
                      className="mt-0.5 shrink-0 text-brand-blue"
                      size={18}
                    />
                    Current Coupons
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">
                    Save on garage door, air duct and chimney services
                  </span>
                </Link>
              </div>
            </section>

            {/* FAQ */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 grid gap-4">
                {page.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-md border border-white/10 bg-coal p-5"
                  >
                    <summary className="cursor-pointer list-none pr-8 text-lg font-black text-white">
                      {faq.question}
                    </summary>
                    <p className="mt-4 leading-7 text-slate-300">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          {/* Booking Form */}
          <aside id="book" className="lg:sticky lg:top-28 lg:self-start">
            <BookingForm compact />
          </aside>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-night py-16 text-white">
        <div className="section-shell flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Ready to book a home service in {page.stateName}?
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Request your appointment online or call us — we are open Monday
              to Saturday, 8 AM to 7 PM.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn-ghost-light">
              <Phone size={17} /> {site.phone}
            </a>
            <Link href="#book" className="btn-primary">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
