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
  title: "Pune to Aurangabad Cab Service",
  description:
    "Book Pune to Aurangabad cab service for heritage visits, family travel, business movement, and airport-connected outstation rides with clear fares and reliable support.",
  path: "/pune-to-aurangabad-cab",
});

const faqItems = [
  {
    question: "What is the Pune to Aurangabad cab fare range?",
    answer:
      "Fare depends on vehicle category, route distance, and trip type. Indicative rates are 13 per km for sedan, 18 per km for SUV, and 22 per km for Innova Crysta. Toll, parking, and applicable taxes are extra unless included in a package.",
  },
  {
    question: "Do you offer one-way cab from Pune to Aurangabad?",
    answer:
      "Yes. One-way bookings are available for direct drop to Aurangabad city, hotels, and nearby landmarks. It is ideal when return travel is planned separately.",
  },
  {
    question: "Can I book a round trip to Aurangabad from Pune?",
    answer:
      "Yes. Round-trip options are available for same-day return and multi-day itineraries, including city travel and nearby sightseeing plans.",
  },
  {
    question: "Is Pune Airport pickup available for this route?",
    answer:
      "Yes. Pune Airport pickup can be arranged for direct transfer to Aurangabad. This helps travelers continue intercity travel immediately after arrival.",
  },
  {
    question: "Are AC and Non AC vehicles both available?",
    answer:
      "Yes. AC cabs are widely available and recommended for long-distance comfort. Non AC choices may be arranged in select categories depending on availability.",
  },
  {
    question: "How does the 300 KM per day billing policy work?",
    answer:
      "For multi-day round-trip bookings, minimum billing is 300 KM per day. If actual usage is lower on a day, that day is still billed at 300 KM as per intercity reservation policy.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Aurangabad Cab", path: "/pune-to-aurangabad-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToAurangabadCabPage() {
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
            <li className="text-zinc-900">Pune to Aurangabad Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Heritage and Business Intercity Travel
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Aurangabad Cab Service for Reliable Long-Distance Road
            Journeys
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Our Pune to Aurangabad cab service is a practical choice for
            travelers planning heritage visits, family movement, and structured
            business trips. With transparent pricing, verified drivers, and
            clean vehicles, we focus on dependable trip execution rather than
            uncertain last-minute arrangements.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/outstation-cab-pune-hero.svg"
              alt="Pune to Aurangabad cab service for intercity business and family travel"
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
              Get Instant Quote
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
          <section aria-labelledby="intro">
            <h2 id="intro" className="text-2xl font-semibold md:text-3xl">
              Introduction: Comfortable Cab Option from Pune to Aurangabad
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Aurangabad attracts travelers for multiple reasons: business
                operations, academic requirements, family functions, and regional
                tourism plans including nearby heritage circuits. Because route
                use-cases differ, travelers often need flexible timing and
                vehicle comfort beyond fixed transport schedules.
              </p>
              <p>
                We provide door-to-door intercity pickup across major Pune zones
                including Baner, Wakad, Hinjewadi, Kothrud, Hadapsar, Kharadi,
                Viman Nagar, and Pimpri-Chinchwad. Pune Airport pickup is also
                available, helping passengers avoid extra transfer steps when
                continuing their journey immediately after flight arrival.
              </p>
              <p>
                Our booking approach is operationally clear: confirm route
                details, share vehicle options, and assign the right cab with
                transparent fare basis. This reduces travel uncertainty and
                supports better planning for long intercity movement.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2 id="distance-time" className="text-2xl font-semibold md:text-3xl">
              Distance and Typical Travel Time
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Aurangabad distance is usually around 230 to 245
                kilometers depending on origin and destination points. Typical
                road time ranges around 5.5 to 7 hours based on traffic, road
                flow, weather, and halt intervals.
              </p>
              <p>
                For fixed appointments, it is best to depart with buffer time,
                especially during high travel windows. A private cab setup gives
                better schedule management than multiple transit switches.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Practical Route Planning Points
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Start early if arrival time is time-critical.</li>
                <li>Share drop landmark for precise route mapping.</li>
                <li>Confirm passenger and luggage count before booking.</li>
                <li>For round trips, align return schedule in advance.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Pune to Aurangabad Pricing Table
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Below are indicative fare estimates based on standard per-km
              charging logic. Final quote is shared before confirmation with
              transparent inclusion and exclusion details.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-100 text-zinc-800">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Vehicle Type</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Per KM Rate</th>
                    <th scope="col" className="px-4 py-3 font-semibold">One Way Est. (245 KM)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Round Trip Est. (490 KM)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Recommended For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">Sedan (Dzire/Etios class)</td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">3,185 + extras</td>
                    <td className="px-4 py-3">6,370 + extras</td>
                    <td className="px-4 py-3">Budget-focused intercity rides</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">SUV (Ertiga class)</td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">4,410 + extras</td>
                    <td className="px-4 py-3">8,820 + extras</td>
                    <td className="px-4 py-3">Family and group movement</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">Innova Crysta</td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">5,390 + extras</td>
                    <td className="px-4 py-3">10,780 + extras</td>
                    <td className="px-4 py-3">Premium highway comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Rule for Multi-Day Round Trips
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                Multi-day round trips follow minimum billing of 300 KM per day.
                If running falls below 300 KM on a day, that day is billed at
                300 KM as per standard intercity reservation practice.
              </p>
            </div>
          </section>

          <section aria-labelledby="trip-types">
            <h2 id="trip-types" className="text-2xl font-semibold md:text-3xl">
              One Way and Round Trip Planning
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                One-way mode is useful for direct drop requirements where return
                is uncertain or separately planned. It keeps booking simpler and
                works well for relocation or long-stay travel.
              </p>
              <p>
                Round-trip mode is beneficial when return timing is known or when
                itinerary includes multiple local movements over one or two days.
                It supports continuity and often reduces return-side uncertainty.
              </p>
              <p>
                We help map your expected schedule to the right model so fares
                remain transparent and trip execution stays smooth.
              </p>
            </div>
          </section>

          <section aria-labelledby="ac-options">
            <h2 id="ac-options" className="text-2xl font-semibold md:text-3xl">
              AC and Non AC Vehicle Mention
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              AC vehicles are generally preferred on Pune to Aurangabad route
              due to duration and comfort requirements. Non AC variants can be
              arranged in selected categories when requested during booking and
              subject to fleet availability.
            </p>
          </section>

          <section aria-labelledby="airport-pickup">
            <h2 id="airport-pickup" className="text-2xl font-semibold md:text-3xl">
              Pune Airport Pickup for Direct Intercity Transfer
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Pune Airport pickup is available for Aurangabad route travelers.
              This service reduces post-landing travel friction and enables
              immediate intercity departure with planned coordination.
            </p>
          </section>

          <section aria-labelledby="why-us">
            <h2 id="why-us" className="text-2xl font-semibold md:text-3xl">
              Why Choose Our Pune to Aurangabad Cab Service
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Transparent Fare Logic</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Clear rate communication before confirmation for confident
                  decision-making.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Route-Ready Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Skilled intercity drivers with practical highway awareness.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Cab Formats</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  One-way and round-trip options for different travel timelines.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Responsive Booking Help</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Fast coordination from first inquiry to final trip confirmation.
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
                <details key={faq.question} className="rounded-xl border border-zinc-200 p-5">
                  <summary className="cursor-pointer text-base font-semibold text-zinc-900">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-zinc-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <LeadForm />

          <section aria-labelledby="cta" className="rounded-2xl bg-zinc-900 p-6 md:p-10">
            <h2 id="cta" className="text-2xl font-semibold text-white md:text-3xl">
              Plan Your Pune to Aurangabad Cab Today
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Send your travel date, pickup point, and trip type to receive
              transparent fare options and quick confirmation from our team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Request Callback
              </Link>
              <a href="tel:+919999999999" className="rounded-lg border border-zinc-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-300">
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
              <li><Link href="/pune-to-solapur-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Solapur Cab</Link></li>
              <li><Link href="/pune-to-sangli-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Sangli Cab</Link></li>
            </ul>
          </aside>
        </main>
      </div>
    </article>
  );
}
