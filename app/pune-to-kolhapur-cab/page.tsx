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
  title: "Pune to Kolhapur Cab Service",
  description:
    "Book Pune to Kolhapur cab service for family travel, Mahalaxmi Temple visits, business trips, and airport-connected outstation rides with transparent per-km pricing.",
  path: "/pune-to-kolhapur-cab",
});

const faqItems = [
  {
    question: "What is the Pune to Kolhapur cab fare?",
    answer:
      "Fare depends on vehicle category, pickup point in Pune, one-way or round-trip requirement, and billed kilometers. Sedan starts near 13 per km, SUV near 18 per km, and Innova Crysta near 22 per km. Tolls, parking, and taxes are charged as applicable unless included in a fixed package quote.",
  },
  {
    question: "Can I book one-way Pune to Kolhapur cab service?",
    answer:
      "Yes. One-way booking is available for direct drop travel to Kolhapur city, hotels, residential addresses, and nearby destinations. It is ideal when return is not needed on the same day.",
  },
  {
    question: "Do you offer round-trip cab from Pune to Kolhapur?",
    answer:
      "Yes. Round-trip service is available for same-day return, weekend family plans, and multi-day schedules. You can share your expected return time while booking for better trip planning.",
  },
  {
    question: "How much time does Pune to Kolhapur road travel take?",
    answer:
      "Typical travel time is around 5.5 to 7.5 hours depending on traffic, weather, and halt duration. Travel on weekends and holiday windows may take longer, so keeping schedule buffer is recommended.",
  },
  {
    question: "Is Pune Airport pickup available for Kolhapur route?",
    answer:
      "Yes. Pune Airport pickup is available for direct intercity transfer to Kolhapur. Driver assignment is aligned with your arrival timing to reduce waiting after landing.",
  },
  {
    question: "Do you provide AC and Non AC cabs for this route?",
    answer:
      "Yes. AC cabs are the most preferred on this long route for comfort. Non AC options can be arranged in select categories depending on availability and seasonal conditions.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Kolhapur Cab", path: "/pune-to-kolhapur-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToKolhapurCabPage() {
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
            <li className="text-zinc-900">Pune to Kolhapur Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Long Route Intercity Cab Booking
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Kolhapur Cab Service for Family, Temple, and Business
            Travel
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Our Pune to Kolhapur cab service is designed for travelers who need
            dependable long-distance road transport with clear pricing and
            reliable trip execution. Whether you are traveling for family
            functions, Mahalaxmi Temple darshan, corporate meetings, or
            hometown visits, you get clean vehicles, experienced drivers, and
            structured communication from booking to drop.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/outstation-cab-pune-hero.svg"
              alt="Pune to Kolhapur cab service for comfortable long-distance outstation travel"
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
              Check Fare Table
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="intro">
            <h2 id="intro" className="text-2xl font-semibold md:text-3xl">
              Introduction: Practical Pune to Kolhapur Road Travel
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Kolhapur is a frequent destination for spiritual visits,
                extended family gatherings, educational commitments, and business
                movement from western Maharashtra. Since this route is longer
                than nearby city transfers, trip comfort and timing discipline
                become more important than ever. Private intercity cab travel
                helps avoid transit changes and gives a direct door-to-door
                experience.
              </p>
              <p>
                Our service covers pickup across Pune including Baner, Wakad,
                Hinjewadi, Kothrud, Hadapsar, Kharadi, Viman Nagar, and
                Pimpri-Chinchwad corridors. We also provide Pune Airport pickup
                for travelers arriving from other cities and heading straight to
                Kolhapur. This avoids fragmented commuting and improves travel
                continuity for families and senior citizens.
              </p>
              <p>
                Many customers choose this route for religious and personal
                reasons where schedule reliability matters. Delays can affect
                temple timing, ceremony attendance, hotel check-in, and return
                planning. We therefore focus on punctual reporting, vehicle
                readiness, and route communication so your itinerary remains
                stable from start to finish.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2 id="distance-time" className="text-2xl font-semibold md:text-3xl">
              Distance and Travel Time from Pune to Kolhapur
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Kolhapur distance is generally around 230 to 250
                kilometers depending on exact pickup and drop points. Total road
                travel time commonly falls between 5.5 and 7.5 hours. Actual
                duration varies with city traffic, weather conditions, highway
                flow, and meal or refreshment stops.
              </p>
              <p>
                Weekend and festival movement can increase travel duration,
                especially near city exits and toll plazas. If your trip has a
                fixed arrival commitment, it is best to start with a time buffer
                rather than target a tight ETA. A dedicated cab gives flexibility
                for planned halts without the schedule risk of mixed transport.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Planning Tips for a Smooth Long Route
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Begin early to avoid city congestion at departure.</li>
                <li>Share final destination landmark for accurate route mapping.</li>
                <li>Mention senior citizens if extra stop planning is needed.</li>
                <li>Keep return timing realistic for same-day round trips.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Pricing Table: Pune to Kolhapur Per-KM Estimates
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              The fare guide below uses standard intercity per-km rates for
              comparison. Final billing depends on live route distance, timing,
              toll, parking, and applicable taxes. We always provide transparent
              breakup before confirmation.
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
                      One Way Est. (250 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Round Trip Est. (500 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Use Case
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Sedan (Dzire/Etios class)
                    </td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">3,250 + extras</td>
                    <td className="px-4 py-3">6,500 + extras</td>
                    <td className="px-4 py-3">Value-focused long travel</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      SUV (Ertiga class)
                    </td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">4,500 + extras</td>
                    <td className="px-4 py-3">9,000 + extras</td>
                    <td className="px-4 py-3">Family and luggage comfort</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Innova Crysta
                    </td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">5,500 + extras</td>
                    <td className="px-4 py-3">11,000 + extras</td>
                    <td className="px-4 py-3">Premium long route comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Round Trip Billing Rule
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                For multi-day round trips, minimum billing follows a 300 KM per
                day policy. If actual running on any day is lower, billing for
                that day is calculated on 300 KM. This keeps vehicle reservation
                practical and ensures uninterrupted service for your itinerary.
              </p>
            </div>
          </section>

          <section aria-labelledby="trip-types">
            <h2 id="trip-types" className="text-2xl font-semibold md:text-3xl">
              One Way and Round Trip Options Explained
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                One-way travel is ideal if you are relocating, staying longer in
                Kolhapur, or continuing onward from your destination. It keeps
                the trip economical and focused on direct drop efficiency without
                return commitment.
              </p>
              <p>
                Round-trip booking is suitable when your return date is known or
                when flexibility is needed for family events, temple visits, or
                business schedules. It reduces uncertainty, especially for
                routes where same-day return timing can shift due to local
                commitments.
              </p>
              <p>
                If your itinerary is not final, share expected windows and we
                can recommend the most practical booking model with transparent
                fare implications.
              </p>
            </div>
          </section>

          <section aria-labelledby="ac-options">
            <h2 id="ac-options" className="text-2xl font-semibold md:text-3xl">
              AC and Non AC Vehicle Availability
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              AC cabs are recommended for Pune to Kolhapur road travel because
              of route length and comfort value. Non AC options are available in
              select categories when specifically requested during booking. We
              suggest selecting based on weather, passenger age profile, and trip
              duration rather than only initial fare comparison.
            </p>
          </section>

          <section aria-labelledby="airport-pickup">
            <h2 id="airport-pickup" className="text-2xl font-semibold md:text-3xl">
              Pune Airport Pickup for Direct Kolhapur Transfer
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Pune Airport pickup is available for all Kolhapur bookings. This
              is useful for travelers who land in Pune and need immediate onward
              transfer for family functions, ceremonies, or business schedules.
              Share your flight ETA and terminal details for coordinated driver
              reporting and smoother departure.
            </p>
          </section>

          <section aria-labelledby="why-us">
            <h2 id="why-us" className="text-2xl font-semibold md:text-3xl">
              Why Book This Route with Us
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Route Familiar Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Experienced drivers for long intercity travel with practical
                  awareness of route and stop planning.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Transparent Costing</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Clear trip estimate before confirmation with explicit mention
                  of toll and other applicable extras.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Trip Modes</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  One-way, same-day return, and multi-day booking support
                  depending on your actual travel need.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Fast Booking Response</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Quick quote and confirmation flow to reduce last-minute travel
                  stress and planning delays.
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
              Ready to Book Your Pune to Kolhapur Cab?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Share your pickup point, date, and trip type to receive a
              transparent fare and confirm the right vehicle quickly. We help
              you travel with confidence on this long-distance route.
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
              Explore More Pune Outstation Routes
            </h2>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
              <li>
                <Link href="/pune-to-mumbai-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Mumbai Cab
                </Link>
              </li>
              <li>
                <Link href="/pune-to-nashik-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Nashik Cab
                </Link>
              </li>
              <li>
                <Link href="/pune-to-shirdi-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Shirdi Cab
                </Link>
              </li>
              <li>
                <Link href="/pune-to-solapur-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Solapur Cab
                </Link>
              </li>
              <li>
                <Link href="/pune-to-sangli-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Sangli Cab
                </Link>
              </li>
              <li>
                <Link href="/pune-to-aurangabad-cab" className="block rounded-lg border border-zinc-200 p-4 font-medium hover:border-zinc-400">
                  Pune to Aurangabad Cab
                </Link>
              </li>
            </ul>
          </aside>
        </main>
      </div>
    </article>
  );
}
