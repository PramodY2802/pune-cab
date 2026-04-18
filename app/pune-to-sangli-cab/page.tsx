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
  title: "Pune to Sangli Cab Service",
  description:
    "Book Pune to Sangli cab service for family travel, business movement, and one-way or round-trip intercity bookings with transparent pricing and reliable support.",
  path: "/pune-to-sangli-cab",
});

const faqItems = [
  {
    question: "What is the estimated fare for Pune to Sangli cab?",
    answer:
      "Fare is based on vehicle type and final billed kilometers. Sedan typically starts near 13 per km, SUV near 18 per km, and Innova Crysta near 22 per km. Additional charges like toll and parking apply unless explicitly included in your package quote.",
  },
  {
    question: "Can I book one-way cab from Pune to Sangli?",
    answer:
      "Yes. One-way trips are available for direct drop to Sangli city and nearby areas. It is the preferred option when immediate return travel is not required.",
  },
  {
    question: "Do you provide round-trip Sangli cabs from Pune?",
    answer:
      "Yes. Same-day and multi-day round-trip options are available depending on your schedule, stop requirements, and return timing.",
  },
  {
    question: "Is Pune Airport pickup supported for this route?",
    answer:
      "Yes. Pune Airport pickup is available for Sangli route bookings. We coordinate driver reporting with your arrival window to avoid unnecessary delays.",
  },
  {
    question: "Are AC and Non AC vehicle options available?",
    answer:
      "Yes. AC vehicles are commonly used and recommended for comfort on this route. Non AC options can be provided in selected categories on request.",
  },
  {
    question: "How does the 300 KM rule apply in round trips?",
    answer:
      "For multi-day round-trip bookings, minimum billing is 300 KM per day. If actual daily running is lower, billing is still done at 300 KM for that day as per standard intercity policy.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Sangli Cab", path: "/pune-to-sangli-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToSangliCabPage() {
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
            <li className="text-zinc-900">Pune to Sangli Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Trusted Intercity Cab Transfers
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Sangli Cab Service with Transparent Fares and Flexible Trip
            Options
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Our Pune to Sangli cab service is crafted for travelers who need
            dependable travel execution, not uncertain last-minute arrangements.
            Whether your trip is for family commitments, business activity,
            educational visits, or hometown travel, we provide a clear booking
            process with practical route support and punctual pickup behavior.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/outstation-cab-pune-hero.svg"
              alt="Pune to Sangli cab service for safe and comfortable outstation travel"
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
              See Pricing
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="intro">
            <h2 id="intro" className="text-2xl font-semibold md:text-3xl">
              Introduction: Better Road Planning for Pune to Sangli
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Sangli is a high-utility intercity route used for both
                personal and professional reasons. Travelers on this corridor
                often prefer direct cab travel because it reduces transfer
                dependency and allows more control over departure and arrival
                timing. This is especially useful for family and event-driven
                journeys where schedule certainty matters.
              </p>
              <p>
                We offer pickups from key Pune zones such as Baner, Wakad,
                Hinjewadi, Kothrud, Hadapsar, Magarpatta, Kharadi, Viman Nagar,
                and Pimpri-Chinchwad. Pune Airport pickup is also available for
                flyers who need immediate onward transfer to Sangli without
                juggling local transport after landing.
              </p>
              <p>
                Route planning is not only about distance; it is about minimizing
                uncertainty. We help by confirming trip type, expected stop
                pattern, and vehicle suitability before booking. This makes your
                travel more predictable and easier to manage.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2 id="distance-time" className="text-2xl font-semibold md:text-3xl">
              Distance and Estimated Travel Time
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Sangli distance is generally around 220 to 245
                kilometers depending on pickup location and final drop point.
                Average travel duration is around 5 to 7 hours in normal
                conditions. Timing can vary due to traffic density, road work,
                weather shifts, and halt requirements.
              </p>
              <p>
                If your trip has fixed commitments, it is wise to start early
                and keep a schedule cushion. Dedicated cab service helps maintain
                timeline control better than multi-mode transfers.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Route Preparation Checklist
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Finalize exact drop point before departure day.</li>
                <li>Share luggage and passenger count accurately.</li>
                <li>Plan meal break timing for long daytime journeys.</li>
                <li>Keep extra time buffer for same-day return travel.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Pune to Sangli Cab Pricing Table
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Indicative fare estimates below are based on standard per-km
              charging structure. Final quote is shared with full clarity before
              you confirm booking.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-100 text-zinc-800">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Vehicle Type</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Per KM Rate</th>
                    <th scope="col" className="px-4 py-3 font-semibold">One Way Est. (240 KM)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Round Trip Est. (480 KM)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Suitable For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">Sedan (Dzire/Etios class)</td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">3,120 + extras</td>
                    <td className="px-4 py-3">6,240 + extras</td>
                    <td className="px-4 py-3">Budget-focused direct travel</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">SUV (Ertiga class)</td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">4,320 + extras</td>
                    <td className="px-4 py-3">8,640 + extras</td>
                    <td className="px-4 py-3">Families and added luggage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">Innova Crysta</td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">5,280 + extras</td>
                    <td className="px-4 py-3">10,560 + extras</td>
                    <td className="px-4 py-3">Premium long-route comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Rule for Multi-Day Round Trips
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                Minimum billing for multi-day round trips is 300 KM per day. If
                actual daily running is lower, billing is still calculated on 300
                KM for that day, which is standard practice for intercity fleet
                reservation.
              </p>
            </div>
          </section>

          <section aria-labelledby="trip-models">
            <h2 id="trip-models" className="text-2xl font-semibold md:text-3xl">
              One Way and Round Trip Booking Models
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                One-way booking is best when you need a simple city-to-city
                transfer with no immediate return. It keeps your fare structure
                straightforward and aligns with direct drop travel plans.
              </p>
              <p>
                Round-trip mode is better when return date or timing is known,
                particularly for family events, scheduled meetings, and
                short-duration stays. It reduces uncertainty and helps keep
                return travel dependable.
              </p>
              <p>
                Our support team helps you compare both models based on your real
                timeline and stop requirements before booking.
              </p>
            </div>
          </section>

          <section aria-labelledby="ac-nonac">
            <h2 id="ac-nonac" className="text-2xl font-semibold md:text-3xl">
              AC and Non AC Cab Choices
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              AC cab options are recommended for comfort on this intercity route.
              Non AC variants can be arranged in select fleets on request. We
              suggest choosing according to season, travel duration, and
              passenger profile for better journey quality.
            </p>
          </section>

          <section aria-labelledby="airport-transfer">
            <h2 id="airport-transfer" className="text-2xl font-semibold md:text-3xl">
              Pune Airport Pickup for Sangli Route
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Pune Airport pickup is available for Sangli cab bookings and is
              frequently used by travelers with urgent onward plans. By sharing
              flight details early, you help us coordinate the transfer more
              efficiently and minimize waiting.
            </p>
          </section>

          <section aria-labelledby="why-book-with-us">
            <h2 id="why-book-with-us" className="text-2xl font-semibold md:text-3xl">
              Why Travelers Book This Route with Us
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Punctual Trip Start</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Timely reporting support with clear communication before
                  departure.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Clear Fare Communication</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Transparent estimate sharing to prevent last-minute pricing
                  surprises.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Comfort-Oriented Fleet</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Vehicle options for budget, family comfort, and premium
                  long-distance requirements.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Travel Formats</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  One-way, same-day return, and multi-day planning support from
                  a single booking flow.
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
              Book Your Pune to Sangli Cab with Confidence
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Share your route and date to receive a transparent fare and quick
              confirmation. We focus on practical, comfortable, and dependable
              intercity travel for every booking type.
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
              Explore Other Route Pages
            </h2>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
              <li><Link href="/pune-to-mumbai-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Mumbai Cab</Link></li>
              <li><Link href="/pune-to-nashik-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Nashik Cab</Link></li>
              <li><Link href="/pune-to-shirdi-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Shirdi Cab</Link></li>
              <li><Link href="/pune-to-kolhapur-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Kolhapur Cab</Link></li>
              <li><Link href="/pune-to-solapur-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Solapur Cab</Link></li>
              <li><Link href="/pune-to-aurangabad-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">Pune to Aurangabad Cab</Link></li>
            </ul>
          </aside>
        </main>
      </div>
    </article>
  );
}
