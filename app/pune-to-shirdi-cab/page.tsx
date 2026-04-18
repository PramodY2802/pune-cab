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
  title: "Pune to Shirdi Cab Service",
  description:
    "Book a reliable Pune to Shirdi cab service for Sai Baba Temple darshan, family trips, and airport pickups. Transparent per-km fares, clean cars, and skilled outstation drivers.",
  path: "/pune-to-shirdi-cab",
});

const faqItems = [
  {
    question: "What is the Pune to Shirdi cab fare?",
    answer:
      "Fare depends on cab category, pickup point in Pune, trip type, and billed kilometers. Sedan starts around 13 per km, SUV around 18 per km, and Innova Crysta around 22 per km. Tolls, parking, and permit charges are billed as applicable unless included in your final quote.",
  },
  {
    question: "Can I book one way Pune to Shirdi cab service?",
    answer:
      "Yes. One-way bookings are available for temple visits, family drop trips, and onward travel plans. Share your preferred pickup time and destination details to receive a quick one-way quote.",
  },
  {
    question: "Do you provide round trip cabs from Pune to Shirdi?",
    answer:
      "Yes. Round-trip plans are available for same-day return and multi-day itineraries. Many devotees book round trips for flexible darshan timing and easier return with family members.",
  },
  {
    question: "How long does Pune to Shirdi travel take by road?",
    answer:
      "Typical travel time is around 4.5 to 6.5 hours depending on traffic, weather, route, and stops. Early departures generally help avoid city congestion and reduce total journey time.",
  },
  {
    question: "Can you arrange pickup from Pune Airport for Shirdi?",
    answer:
      "Yes. We provide airport pickup from Pune Airport with direct transfers to Shirdi. Driver details are shared in advance and pickups are coordinated according to your flight timing.",
  },
  {
    question: "Is this service suitable for senior citizen temple travel?",
    answer:
      "Yes. Families traveling with elders can choose comfortable vehicles with extra space and planned rest stops. Drivers are briefed for smooth driving and practical support during long rides.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Shirdi Cab", path: "/pune-to-shirdi-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToShirdiCabPage() {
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
            <li className="text-zinc-900">Pune to Shirdi Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Devotional and Family Intercity Travel
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Shirdi Cab Service for Comfortable Sai Baba Temple Travel
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Planning a spiritual trip to Shirdi with family, parents, or a
            group of devotees? Our Pune to Shirdi cab service is built for safe,
            punctual, and comfortable road travel. Whether you need an early
            morning departure for darshan, a late-night return after temple
            visit, or airport-connected pickup from Pune Airport, we provide
            trained drivers, clean vehicles, and transparent pricing with no
            last-minute confusion.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/pune-to-shirdi-cab-hero.svg"
              alt="Pune to Shirdi cab service for Sai Baba Temple family travel"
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
              Get Instant Fare
            </Link>
            <a
              href="#pricing"
              className="rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-500"
            >
              Check Pricing
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="intro">
            <h2 id="intro" className="text-2xl font-semibold md:text-3xl">
              Introduction: Reliable Cab Service from Pune to Shirdi
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Shirdi is one of Maharashtra&apos;s most visited pilgrimage
                destinations, and road travel remains the preferred mode for
                families and groups because it offers flexibility, privacy, and
                control over timing. Public transport can be crowded during
                weekends, Thursdays, and festival dates, so many travelers
                choose a private cab for a smoother door-to-door journey.
              </p>
              <p>
                Our Pune to Shirdi cab service is designed to reduce travel
                stress from the first call to final drop. You can start from
                Kothrud, Baner, Wakad, Hinjewadi, Magarpatta, Hadapsar,
                Kharadi, Viman Nagar, Pimpri-Chinchwad, and nearby localities.
                We also arrange direct pickup from Pune Airport for passengers
                flying in from other cities before heading for darshan.
              </p>
              <p>
                Many devotees travel in mixed-age groups where comfort matters
                as much as fare. That is why we provide sedan, SUV, and premium
                categories with transparent per-km billing. You can choose a
                one-way trip if you plan to stay in Shirdi, or a round trip if
                you want same-day return after temple visit. Our focus is
                practical: dependable communication, verified drivers, and a
                comfortable ride for spiritual travel.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2
              id="distance-time"
              className="text-2xl font-semibold md:text-3xl"
            >
              Pune to Shirdi Distance and Travel Time
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Shirdi distance is generally around 185 to 205
                kilometers, depending on your pickup location in Pune and final
                drop point near the temple area, hotel, or bus stand. Travel
                time is usually between 4.5 and 6.5 hours and may change based
                on route selection, city traffic, weather, and roadwork.
              </p>
              <p>
                Pilgrimage travel often includes scheduled halts for meals,
                elderly convenience, and temple queue planning. If you are
                trying to reach before a specific aarti slot at Shirdi Temple,
                start early and keep a timing buffer. Our team helps estimate
                realistic arrival windows so your temple plan remains smooth.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Smart Planning Tips for Temple Trips
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Leave Pune before peak hours for faster highway exit.</li>
                <li>
                  Share darshan timing in advance so pickup time can be planned
                  properly.
                </li>
                <li>
                  Confirm hotel or temple gate drop location to avoid local
                  confusion.
                </li>
                <li>
                  Keep return buffer if booking same-day round trip from
                  Shirdi.
                </li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2
              id="pricing-heading"
              className="text-2xl font-semibold md:text-3xl"
            >
              Pricing Table for Pune to Shirdi Cab Booking
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Below is an indicative fare table based on standard per-km rates
              for intercity travel. Final trip amount can vary according to
              exact route distance, pickup timing, tolls, parking, waiting
              hours, and permit-related charges. We always provide a clear quote
              before confirmation so you can compare options and book with
              confidence.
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
                      One Way Est. (200 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Round Trip Est. (400 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Best For
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Sedan (Dzire/Etios class)
                    </td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">2,600 + extras</td>
                    <td className="px-4 py-3">5,200 + extras</td>
                    <td className="px-4 py-3">Couples and small families</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      SUV (Ertiga class)
                    </td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">3,600 + extras</td>
                    <td className="px-4 py-3">7,200 + extras</td>
                    <td className="px-4 py-3">Family groups with luggage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Innova Crysta
                    </td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">4,400 + extras</td>
                    <td className="px-4 py-3">8,800 + extras</td>
                    <td className="px-4 py-3">Premium long-ride comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Round Trip Billing Rule
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                For multi-day round-trip bookings, minimum billing follows a
                300 KM per day rule. If actual running is lower on any day,
                billing is calculated on 300 KM for that day. This rule keeps
                vehicle allocation fair and ensures driver and cab availability
                throughout your reserved itinerary.
              </p>
            </div>
          </section>

          <section aria-labelledby="vehicle-options">
            <h2
              id="vehicle-options"
              className="text-2xl font-semibold md:text-3xl"
            >
              Vehicle Options for Shirdi Family and Devotional Travel
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Each Shirdi trip is different. Some customers travel in pairs
                for a short darshan plan, while others travel with children and
                elders for a more relaxed two-day schedule. Choosing the right
                vehicle makes the journey easier, especially when luggage,
                comfort, and stop flexibility are important.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Which Cab Category Should You Choose?
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Sedan: value-focused choice for 1-3 travelers.</li>
                <li>SUV: better for 4-6 passengers and temple luggage.</li>
                <li>Crysta: premium option for long travel with elders.</li>
                <li>
                  Airport-linked groups: higher-boot options are usually better.
                </li>
              </ul>
              <p>
                If your trip starts from Pune Airport and continues directly to
                Shirdi Temple area, share passenger and baggage details in
                advance. Our team will recommend the most practical vehicle
                instead of upselling a category you do not need.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-choose-us">
            <h2
              id="why-choose-us"
              className="text-2xl font-semibold md:text-3xl"
            >
              Why Families Prefer Our Pune to Shirdi Cab Service
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Temple Trip Expertise</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  We regularly handle Sai Baba Temple travel schedules including
                  early departures and planned darshan arrivals.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Clear Fare Communication</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Before confirmation, you receive vehicle-wise pricing with
                  clear mention of applicable extras.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Verified Outstation Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Professional drivers familiar with Pune-Shirdi road movement,
                  safe highway behavior, and family travel comfort.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Trip Types</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  One-way, same-day return, and multi-day round-trip plans are
                  available according to your schedule.
                </p>
              </div>
            </div>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              From first-time devotees to regular family travelers, customers
              choose this Pune to Shirdi cab service for reliability and
              consistency. You get practical support, route awareness, and
              predictable service quality for an important spiritual journey.
            </p>
          </section>

          <section aria-labelledby="booking-process">
            <h2
              id="booking-process"
              className="text-2xl font-semibold md:text-3xl"
            >
              Booking Process: Quick Confirmation in 5 Steps
            </h2>
            <ol className="mt-4 space-y-3 text-base leading-8 text-zinc-700">
              <li>
                <strong>Step 1 - Share travel plan:</strong> Pickup address,
                date, time, number of passengers, and one-way or round-trip
                requirement.
              </li>
              <li>
                <strong>Step 2 - Get fare options:</strong> Receive transparent
                pricing across sedan, SUV, and premium categories.
              </li>
              <li>
                <strong>Step 3 - Select vehicle:</strong> Choose based on
                comfort, luggage, and budget preference.
              </li>
              <li>
                <strong>Step 4 - Confirm and assign:</strong> We lock your cab
                and share driver details before departure.
              </li>
              <li>
                <strong>Step 5 - Travel with support:</strong> Coordination is
                available throughout the trip for route and timing updates.
              </li>
            </ol>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              This process helps avoid confusion during high-demand days when
              temple travel is heavy. For same-day return trips, we recommend
              sharing expected darshan duration in advance so your return plan
              stays smooth and well managed.
            </p>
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

          <section
            aria-labelledby="cta"
            className="rounded-2xl bg-zinc-900 p-6 md:p-10"
          >
            <h2 id="cta" className="text-2xl font-semibold text-white md:text-3xl">
              Book Your Pune to Shirdi Cab Today
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Secure your cab in advance for a peaceful temple trip with
              dependable timing, clean vehicles, and transparent fare. Whether
              you need airport pickup from Pune Airport or direct home pickup
              for family darshan, we can confirm the best option quickly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Request Booking Call
              </Link>
              <a
                href="#faq-heading"
                className="rounded-lg border border-zinc-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-300"
              >
                Read FAQs
              </a>
            </div>
          </section>

          <aside
            aria-labelledby="related-routes"
            className="border-t border-zinc-200 pt-10"
          >
            <h2
              id="related-routes"
              className="text-2xl font-semibold md:text-3xl"
            >
              Explore More Pune Outstation Routes
            </h2>
            <p className="mt-3 text-base leading-8 text-zinc-700">
              Compare route options and plan your next journey with our other
              intercity pages:
            </p>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
              <li>
                <Link
                  href="/pune-to-mumbai-cab"
                  className="block rounded-lg border border-zinc-200 p-4 font-medium text-zinc-900 hover:border-zinc-400"
                >
                  Pune to Mumbai Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/pune-to-nashik-cab"
                  className="block rounded-lg border border-zinc-200 p-4 font-medium text-zinc-900 hover:border-zinc-400"
                >
                  Pune to Nashik Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/pune-to-kolhapur-cab"
                  className="block rounded-lg border border-zinc-200 p-4 font-medium text-zinc-900 hover:border-zinc-400"
                >
                  Pune to Kolhapur Cab
                </Link>
              </li>
            </ul>
          </aside>
        </main>
      </div>
    </article>
  );
}
