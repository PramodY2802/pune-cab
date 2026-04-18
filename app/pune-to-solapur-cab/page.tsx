import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import {
  createBreadcrumbSchema,
  createFAQSchema,
  createPageMetadata,
} from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "Pune to Solapur Cab Service",
  description:
    "Book Pune to Solapur cab service for business travel, family visits, and one-way or round-trip intercity journeys with transparent pricing and dependable pickup.",
  path: "/pune-to-solapur-cab",
});

const faqItems = [
  {
    question: "How much does Pune to Solapur cab booking cost?",
    answer:
      "Cost is calculated based on vehicle type and billed kilometers. Indicative rates are around 13 per km for sedan, 18 per km for SUV, and 22 per km for Innova Crysta. Toll, parking, and tax components are additional unless included in your final quoted package.",
  },
  {
    question: "Do you provide same-day one-way Pune to Solapur cabs?",
    answer:
      "Yes. Same-day one-way service is available from Pune city and nearby pickup zones. It is suitable for direct drop travel when return is not required immediately.",
  },
  {
    question: "Can I get round-trip cab service for Solapur route?",
    answer:
      "Yes. We provide same-day and multi-day round-trip options based on your schedule. You can confirm return timing in advance or choose a flexible return window.",
  },
  {
    question: "Is Pune Airport pickup available for Solapur transfer?",
    answer:
      "Yes. Pune Airport pickup is available for direct intercity transfer to Solapur. Driver details are shared before arrival for smooth handover and departure.",
  },
  {
    question: "Do you provide AC and Non AC vehicles?",
    answer:
      "Yes. AC vehicles are widely available and recommended for comfort on this route. Non AC options can be arranged in specific categories based on availability at booking time.",
  },
  {
    question: "What is the 300 KM minimum rule for round trips?",
    answer:
      "For multi-day round-trip plans, minimum billing is 300 KM per day. If actual daily usage is below 300 KM, billing for that day is calculated on the 300 KM minimum.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Solapur Cab", path: "/pune-to-solapur-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToSolapurCabPage() {
  return (
    <article className="bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-600">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-zinc-900 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-900">Pune to Solapur Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Reliable Intercity Taxi Support
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Solapur Cab Service for Fast, Comfortable, and Planned Road
            Travel
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            This Pune to Solapur cab service is built for travelers who value
            dependable pickup, predictable travel flow, and clear pricing.
            Whether your trip is for a family function, official work, academic
            commitments, or personal travel, you get a well-structured booking
            process and route-ready drivers for better on-road experience.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/outstation-cab-pune-hero.svg"
              alt="Pune to Solapur cab service with clean vehicles and trusted drivers"
              width={1200}
              height={630}
              priority
              className="h-auto w-full"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Get Fare Quote
            </Link>
            <a
              href="#pricing"
              className="rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-500"
            >
              View Pricing
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="introduction">
            <h2 id="introduction" className="text-2xl font-semibold md:text-3xl">
              Introduction: Why Travelers Prefer Cab from Pune to Solapur
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Intercity routes like Pune to Solapur are commonly used for
                time-sensitive travel where reliability matters more than just
                ticket availability. Public transport can be useful in some
                situations, but it often adds transfer steps, waiting, and rigid
                timing constraints. A private cab route removes these friction
                points and provides direct end-to-end control.
              </p>
              <p>
                Our service supports pickups from key Pune locations such as
                Baner, Wakad, Hinjewadi, Kothrud, Hadapsar, Magarpatta, Kharadi,
                Viman Nagar, and Pimpri-Chinchwad areas. Pune Airport pickup is
                also available if your trip begins immediately after landing.
                This is especially useful for professionals and families on
                tight schedules.
              </p>
              <p>
                The route is often chosen for official visits, family events,
                educational movement, and planned return journeys. For this
                reason, we emphasize practical coordination, not generic booking
                messages. You get clarity on fare basis, pickup timing, and
                vehicle selection so the trip runs with fewer surprises.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2 id="distance-time" className="text-2xl font-semibold md:text-3xl">
              Distance and Time from Pune to Solapur
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Solapur distance generally falls around 250 to 270
                kilometers depending on your exact origin and destination points.
                Average road travel time is around 5.5 to 7 hours, though this
                can vary with city traffic, highway movement, and weather.
              </p>
              <p>
                Travelers with fixed appointments should plan buffer time,
                especially during peak travel windows and weekend movement. A
                dedicated cab gives the flexibility to optimize departure time,
                choose practical halt points, and maintain overall schedule
                consistency.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Useful Planning Suggestions
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Confirm pickup landmark and preferred route in advance.</li>
                <li>Leave early for important meetings or ceremonies.</li>
                <li>Share luggage details for better vehicle assignment.</li>
                <li>Keep a return buffer for same-day round trip plans.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Transparent Pricing Table for Pune to Solapur Cabs
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              The following table gives indicative fare calculations based on
              standard per-km rates. Final amount is shared before booking and
              includes route-specific factors like toll, parking, and applicable
              charges.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-100 text-zinc-800">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Vehicle Type
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Per KM Rate
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      One Way Est. (270 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Round Trip Est. (540 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Best Fit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Sedan (Dzire/Etios class)
                    </td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">3,510 + extras</td>
                    <td className="px-4 py-3">7,020 + extras</td>
                    <td className="px-4 py-3">Economical city-to-city travel</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      SUV (Ertiga class)
                    </td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">4,860 + extras</td>
                    <td className="px-4 py-3">9,720 + extras</td>
                    <td className="px-4 py-3">Family trips with luggage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Innova Crysta
                    </td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">5,940 + extras</td>
                    <td className="px-4 py-3">11,880 + extras</td>
                    <td className="px-4 py-3">Premium highway comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Round Trip Rule
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                Multi-day round trips follow a minimum 300 KM per day billing
                policy. If any day&apos;s running is below 300 KM, that day is
                billed at 300 KM. This ensures route allocation remains practical
                throughout the reserved period.
              </p>
            </div>
          </section>

          <section aria-labelledby="one-way-round-trip">
            <h2 id="one-way-round-trip" className="text-2xl font-semibold md:text-3xl">
              One Way and Round Trip: Choosing the Right Model
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                One-way booking works best for direct travel where return is not
                immediate. It helps keep billing straightforward and is often
                selected by passengers relocating or staying longer in Solapur.
              </p>
              <p>
                Round-trip booking suits customers with fixed return plans,
                same-day business tasks, and family programs. It gives better
                operational continuity and reduces uncertainty around return
                availability.
              </p>
              <p>
                If you are uncertain about final return timing, share your rough
                schedule while booking. We can guide you on the most cost- and
                time-efficient structure.
              </p>
            </div>
          </section>

          <section aria-labelledby="ac-nonac">
            <h2 id="ac-nonac" className="text-2xl font-semibold md:text-3xl">
              AC and Non AC Cab Options on This Route
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              AC vehicles are preferred for Pune to Solapur due to route length
              and weather comfort. Non AC variants may be available in selected
              fleets when requested. During quote confirmation, mention your
              comfort preference to match trip expectations correctly.
            </p>
          </section>

          <section aria-labelledby="airport-pickup">
            <h2 id="airport-pickup" className="text-2xl font-semibold md:text-3xl">
              Pune Airport Pickup for Direct Solapur Intercity Transfer
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              We provide Pune Airport pickup for Solapur route bookings to reduce
              transfer delays after arrival. This is especially useful for
              travelers with urgent schedules who want a direct and reliable
              onward journey from airport to destination.
            </p>
          </section>

          <section aria-labelledby="why-choose-us">
            <h2 id="why-choose-us" className="text-2xl font-semibold md:text-3xl">
              Why Choose Our Pune to Solapur Cab Service
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Clear Fare Visibility</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Rate structure and applicable extras are explained before
                  booking so decision-making stays transparent.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Dependable Reporting</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Driver and vehicle details are shared in advance for smoother
                  trip initiation.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Long Route Readiness</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Assigned drivers are familiar with intercity route behavior and
                  practical halt planning.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Trip Execution</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  One-way, same-day return, and multi-day options supported based
                  on your actual travel requirement.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-semibold md:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {faqItems.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-xl border border-zinc-200 p-5"
                >
                  <summary className="cursor-pointer text-base font-semibold text-zinc-900">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-zinc-700">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <LeadForm />

          <section aria-labelledby="cta" className="rounded-2xl bg-zinc-900 p-6 md:p-10">
            <h2 id="cta" className="text-2xl font-semibold text-white md:text-3xl">
              Confirm Your Pune to Solapur Cab in Minutes
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Share your trip details now to get a clear fare and vehicle
              options. Our team helps you finalize the right cab quickly with
              practical route support and transparent billing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Request Callback
              </Link>
              <a
                href="tel:+919999999999"
                className="rounded-lg border border-zinc-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-300"
              >
                Call Now
              </a>
            </div>
          </section>

          <aside aria-labelledby="related-routes" className="border-t border-zinc-200 pt-10">
            <h2 id="related-routes" className="text-2xl font-semibold md:text-3xl">
              Explore Other Pune Outstation Routes
            </h2>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
              <li><Link href="/pune-to-mumbai-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Mumbai Cab</Link></li>
              <li><Link href="/pune-to-nashik-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Nashik Cab</Link></li>
              <li><Link href="/pune-to-shirdi-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Shirdi Cab</Link></li>
              <li><Link href="/pune-to-kolhapur-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Kolhapur Cab</Link></li>
              <li><Link href="/pune-to-sangli-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Sangli Cab</Link></li>
              <li><Link href="/pune-to-aurangabad-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Aurangabad Cab</Link></li>
            </ul>
          </aside>
        </main>
      </div>
    </article>
  );
}
