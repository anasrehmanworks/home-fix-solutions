import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Star
} from "lucide-react";

import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { TransitionLink } from "@/components/ServiceTransition";
import {
  cityPagePath,
  cityPages,
  getCityPage,
  siblingCityPages,
  type CityPageData
} from "@/lib/cities";
import { familyPairs } from "@/lib/gallery";
import { allReviews } from "@/lib/reviews";
import { createMetadata, getService, offers, site } from "@/lib/site";

type Props = {
  params: Promise<{ state: string; city: string; service: string }>;
};

export function generateStaticParams() {
  return cityPages.map((page) => ({
    state: page.stateSlug,
    city: page.citySlug,
    service: page.serviceSlug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city, service } = await params;
  const page = getCityPage(state, city, service);
  if (!page) return {};
  return createMetadata({
    title: page.title,
    description: page.description,
    path: cityPagePath(page),
    image: page.heroImage
  });
}

const processByCategory: Record<string, { title: string; text: string }[]> = {
  "Garage Door": [
    {
      title: "Tell us what's happening",
      text: "Call or book online with the problem you noticed, your address and ZIP, and a two-hour appointment slot that suits you."
    },
    {
      title: "Full-system inspection",
      text: "The technician inspects the springs, cables, rollers, tracks, panels, opener and safety sensors to find the actual cause — not just the loudest symptom."
    },
    {
      title: "Clear options before work starts",
      text: "You hear what is urgent, what can wait, and whether repair or replacement makes sense, in plain language and without pressure."
    },
    {
      title: "Repair and safety check",
      text: "The repair is completed and the whole system is tested — balance, travel, sensors and auto-reverse — before the visit is finished."
    }
  ],
  "Air Duct Cleaning": [
    {
      title: "Tell us about your system",
      text: "Call or book online — the form asks how many units your home has and what is happening with your ductwork, so the visit is planned around your setup."
    },
    {
      title: "Vent and return inspection",
      text: "The technician looks over your supply vents, return ducts and registers to confirm where buildup is concentrated."
    },
    {
      title: "Cleaning of ducts and registers",
      text: "Supply vents, return ducts and registers are cleaned as booked, with any sanitizing or dryer vent work you requested handled on the same visit."
    },
    {
      title: "System review",
      text: "The appointment finishes with a review of the system, so you know what was cleaned and the condition it was left in."
    }
  ],
  "Chimney Cleaning": [
    {
      title: "Tell us about your fireplace",
      text: "Call or book online — the form asks when your chimney was last swept, so the visit is planned around your fireplace's history."
    },
    {
      title: "Chimney and flue inspection",
      text: "The technician looks over the firebox, flue and cap, and notes any blockage, moisture or wear before sweeping begins."
    },
    {
      title: "Sweeping and soot removal",
      text: "The flue is swept and soot and creosote buildup removed, with the firebox cleaned and cared for as booked."
    },
    {
      title: "Cleanup and condition notes",
      text: "The room is left clean, and you receive clear notes on the chimney's condition — including anything that deserves repair attention."
    }
  ],
  "Dryer Vent Cleaning": [
    {
      title: "Tell us how your dryer is behaving",
      text: "Call or book online — the form asks about drying times and lint, so the visit is planned around the symptoms you have noticed."
    },
    {
      title: "Vent line inspection",
      text: "The technician locates the full vent run and the exterior hood, and checks where lint has been collecting."
    },
    {
      title: "Full-run lint clearing",
      text: "Lint is cleared from the entire vent run and the exterior hood, not just at the dryer end."
    },
    {
      title: "Airflow review",
      text: "The appointment finishes with an airflow check, so you can confirm the dryer is exhausting properly again."
    }
  ]
};

export default async function CityServicePage({ params }: Props) {
  const { state, city, service } = await params;
  const page = getCityPage(state, city, service);
  if (!page) notFound();

  const pagePath = cityPagePath(page);
  const parentService = getService(page.serviceSlug);
  const matchedOffer = offers.find((offer) => offer.serviceSlug === page.serviceSlug);
  const review = allReviews.find((r) => r.service === page.reviewService);
  const beforeAfter = familyPairs[page.category];
  const siblings = siblingCityPages(page);
  const steps =
    processByCategory[page.serviceTitle] ?? processByCategory[page.category] ?? [];
  const cityLabel = `${page.cityName}, ${page.stateAbbr}`;

  const relatedLinks: { href: string; label: string; note: string }[] = [
    ...siblings.map((sibling) => ({
      href: cityPagePath(sibling),
      label: `${sibling.serviceTitle} in ${cityLabel}`,
      note: `Also covered across ${sibling.zipSummary.toLowerCase()}`
    })),
    ...(parentService
      ? [
          {
            href: `/services/${parentService.slug}`,
            label: parentService.title,
            note: "Full service details, options and FAQs"
          }
        ]
      : []),
    ...(page.serviceSlug === "garage-door-repair" || page.citySlug === "charlotte"
      ? [
          {
            href: "/areas-we-serve/charlotte/garage-door-repair",
            label: "Garage Door Repair in Charlotte, NC",
            note: "Our dedicated Charlotte service page"
          }
        ]
      : []),
    {
      href: "/areas-we-serve",
      label: "All Areas We Serve",
      note: "Every state and city page in our network"
    }
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${page.serviceTitle} in ${cityLabel}`,
            serviceType: page.serviceTitle,
            provider: {
              "@type": "LocalBusiness",
              name: site.name,
              telephone: site.phone
            },
            areaServed: {
              "@type": "City",
              name: page.cityName,
              containedInPlace: {
                "@type": "State",
                name: page.stateName
              }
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
                name: cityLabel,
                item: `${site.url}${pagePath}`
              },
              {
                "@type": "ListItem",
                position: 4,
                name: page.serviceTitle,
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
          alt={`${page.serviceTitle} in ${cityLabel}`}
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
              { label: cityLabel },
              { label: page.serviceTitle }
            ]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow text-brand-ice">
              {page.serviceTitle} in {page.cityName}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">
              {page.serviceTitle} in {cityLabel}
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
                Book {page.serviceTitle}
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
                Areas We Cover in {page.cityName}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-200">
                Our {page.serviceTitle.toLowerCase()} coverage in {page.cityName}{" "}
                spans <strong className="text-white">{page.zipSummary}</strong>,
                including:
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {page.areas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-smoke px-3 py-1.5 text-sm font-bold text-slate-200"
                  >
                    <MapPin size={13} className="text-brand-blue" />
                    {area}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-base leading-8 text-slate-200">
                Do not see your neighbourhood listed? Coverage is set by ZIP
                code, not by neighbourhood name — enter your ZIP in the booking
                form and we will confirm coverage for your exact address when
                we call you back.
              </p>
            </section>

            {/* Problems */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                {page.problemsHeading}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-200">
                {page.problemsIntro}
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {page.problems.map((problem) => (
                  <div
                    key={problem.title}
                    className="rounded-md border border-white/10 p-5"
                  >
                    <h3 className="font-black text-white">{problem.title}</h3>
                    <p className="mt-2 leading-7 text-slate-300">
                      {problem.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Services */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                {page.serviceTitle} Services in {page.cityName}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-200">
                {page.servicesIntro}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {page.services.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-md border border-white/10 bg-coal p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-brand-blue"
                      size={20}
                    />
                    <span className="font-semibold leading-6 text-slate-200">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              {parentService && (
                <p className="mt-6 text-base leading-8 text-slate-200">
                  For the complete picture — options, warning signs and
                  detailed FAQs — see our main{" "}
                  <Link
                    href={`/services/${parentService.slug}`}
                    className="font-bold text-brand-sky underline decoration-brand-blue underline-offset-4 transition hover:text-brand-ice"
                  >
                    {parentService.title}
                  </Link>{" "}
                  page.
                </p>
              )}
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

            {/* Process */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                How It Works
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-md border border-white/10 p-5"
                  >
                    <p className="text-sm font-black uppercase tracking-wide text-brand-blue">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-2 font-black text-white">{step.title}</h3>
                    <p className="mt-2 leading-7 text-slate-300">{step.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Offer */}
            {matchedOffer && (
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-brand-blue bg-coal p-6">
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-brand-blue">
                    Current Offer
                  </p>
                  <p className="mt-1.5 text-lg font-bold leading-7 text-slate-100">
                    {matchedOffer.discount} {matchedOffer.title} — use code{" "}
                    {matchedOffer.code} when you book. {matchedOffer.details}.
                  </p>
                </div>
                <TransitionLink
                  href={`/offers/${matchedOffer.slug}`}
                  className="btn-primary"
                >
                  View Coupon
                </TransitionLink>
              </div>
            )}

            {/* Before / After */}
            {beforeAfter && (
              <section className="mt-14">
                <h2 className="text-3xl font-black text-white md:text-4xl">
                  {beforeAfter.label}
                </h2>
                <div className="mt-5">
                  <BeforeAfterSlider
                    before={beforeAfter.before}
                    after={beforeAfter.after}
                    title={beforeAfter.label}
                    description="Drag the handle to compare the before and after result."
                  />
                </div>
              </section>
            )}

            {/* Review */}
            {review && (
              <figure className="mt-12 rounded-2xl bg-night p-7 text-white">
                <div className="mb-4 flex gap-1 text-brand-sky">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="text-lg leading-8 text-slate-100">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4">
                  <span className="block text-sm font-black text-brand-ice">
                    {review.name}
                  </span>
                  <span className="mt-1 block text-xs font-bold text-slate-300">
                    {review.service}
                  </span>
                </figcaption>
              </figure>
            )}

            {/* Related local pages */}
            <section className="mt-14">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                More Local Service Pages
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {relatedLinks.map((link) => (
                  <TransitionLink
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl border border-white/10 p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                  >
                    <span className="flex items-start gap-2 font-bold text-slate-100">
                      <ShieldCheck
                        className="mt-0.5 shrink-0 text-brand-blue"
                        size={18}
                      />
                      {link.label}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-slate-400">
                      {link.note}
                    </span>
                  </TransitionLink>
                ))}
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
            <BookingForm
              compact
              initialCategory={page.category}
              initialService={page.serviceTitle}
            />
          </aside>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-night py-16 text-white">
        <div className="section-shell flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Ready to book {page.serviceTitle.toLowerCase()} in {page.cityName}?
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Request your appointment online or call us — we serve{" "}
              {page.zipSummary.toLowerCase()} and are open Monday to Saturday,
              8 AM to 7 PM.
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
