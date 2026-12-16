import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { cityPagePath, cityPages } from "@/lib/cities";
import { statePagePath, statePages } from "@/lib/states";
import { createMetadata, site, statesServed } from "@/lib/site";

export const metadata = createMetadata({
  title: "Areas We Serve — Garage Door, Air Duct & Home Services by City",
  description:
    "Garage door repair, air duct cleaning, chimney cleaning and home services by city and state — dedicated local pages for Houston, Dallas, Miami, Charlotte and more. Call (737) 347-0061.",
  path: "/areas-we-serve"
});

export default function AreasWeServePage() {
  return (
    <>

      <PageHero
        crumbs={[{ label: "Areas We Serve" }]}
        eyebrow="Service Areas"
        title="Areas We Serve"
        intro="Home Fix Solution proudly serves customers across 30+ states for garage door services, air duct cleaning, chimney cleaning, plumbing, electrician, locksmith, roofing, and HVAC requests. Explore our service footprint below — and for the cities where our coverage runs deepest, visit the dedicated local service pages with ZIP-level coverage, local FAQs and booking."
      >
        <a href={site.phoneHref} className="btn-primary mt-8">
          Call <span>{site.phone}</span>
        </a>
      </PageHero>

      <section className="bg-coal py-16">
        <div className="section-shell">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {statesServed.map((state) =>
              statePages.some((sp) => sp.stateName === state) ? (
                <Link
                  key={state}
                  href={statePagePath(
                    statePages.find((sp) => sp.stateName === state)!
                  )}
                  className="flex items-center gap-3 rounded-xl border border-brand-blue/40 bg-smoke p-4 font-bold transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                >
                  <MapPin className="text-brand-blue" size={20} />
                  <span>Home Services in {state}</span>
                  <span className="ml-auto rounded-full bg-brand-blue px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                    State page
                  </span>
                </Link>
              ) : state === "North Carolina" ? (
                <Link
                  key={state}
                  href="/areas-we-serve/charlotte/garage-door-repair"
                  className="flex items-center gap-3 rounded-xl border border-brand-blue/40 bg-smoke p-4 font-bold transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                >
                  <MapPin className="text-brand-blue" size={20} />
                  <span>Garage Door Repair in Charlotte, NC</span>
                  <span className="ml-auto rounded-full bg-brand-blue px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                    Charlotte page
                  </span>
                </Link>
              ) : (
                <div
                  key={state}
                  className="flex items-center gap-3 rounded-xl border border-white/10 p-4 font-bold"
                >
                  <MapPin className="text-brand-blue" size={20} />
                  {state}
                </div>
              )
            )}
          </div>

          <div className="mt-14">
            <p className="eyebrow text-brand-ice">Popular City Services</p>

            <h2 className="mt-3 font-display text-3xl font-semibold text-white">
              Local Service Pages for Our Deepest Coverage Areas
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              These dedicated city pages are built on our verified ZIP-code
              coverage — each one lists the neighbourhoods and ZIP codes we
              serve in that city, the problems local homeowners call about,
              city-specific FAQs and direct booking.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cityPages.map((page) => (
                <Link
                  key={cityPagePath(page)}
                  href={cityPagePath(page)}
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-smoke p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-crisp"
                >
                  <MapPin className="mt-0.5 shrink-0 text-brand-blue" size={20} />
                  <span>
                    <span className="block font-bold text-white">
                      {page.serviceTitle} in {page.cityName}, {page.stateAbbr}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-slate-400">
                      {page.zipSummary}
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
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl bg-night p-7 text-white md:p-9">
            <p className="eyebrow text-brand-ice">
              Charlotte, North Carolina
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold">
              Garage Door Repair in Charlotte
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              Home Fix Solution provides professional garage door repair
              services for residential and commercial properties in Charlotte,
              NC. Explore our dedicated service page for more information,
              service details, FAQs, and booking options.
            </p>

            <Link
              href="/areas-we-serve/charlotte/garage-door-repair"
              className="btn-primary mt-6 inline-flex"
            >
              Garage Door Repair in Charlotte, NC
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
