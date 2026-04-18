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
  title: "Pune to Nashik Cab Service",
  description:
    "Book Pune to Nashik cab service for Trimbakeshwar Temple visits, Sula Vineyards tours, and weekend travel from Pune. Transparent per-km pricing, clean vehicles, and verified drivers.",
  path: "/pune-to-nashik-cab",
});

const faqItems = [
  {
    question: "What is the fare for Pune to Nashik cab service?",
    answer:
      "Fare depends on vehicle category, trip type, and total billed kilometers. Standard rates begin around 13 per km for sedan, 18 per km for SUV, and 22 per km for Innova Crysta. Toll, parking, and applicable taxes are added unless included in a package quote.",
  },
  {
    question: "Do you offer one-way and round-trip options for Nashik?",
    answer:
      "Yes. You can book one-way travel if you are staying in Nashik, or choose round trip for same-day return, weekend travel from Pune, or multi-day plans including Trimbakeshwar and local sightseeing.",
  },
  {
    question: "Can I book Pune Airport pickup for Nashik route?",
    answer:
      "Yes. We provide Pune Airport pickup and direct transfer to Nashik city, Trimbakeshwar Temple area, hotels, or nearby destinations. Flight timing is considered while assigning the driver.",
  },
  {
    question: "How long does Pune to Nashik travel usually take?",
    answer:
      "Typical road travel time is around 4 to 6 hours based on traffic, route, weather, and halt duration. Weekend and holiday movement can increase travel time, so it is better to keep schedule buffer.",
  },
  {
    question: "Can you cover Sula Vineyards and Trimbakeshwar in one trip?",
    answer:
      "Yes. Many travelers book a customized itinerary that includes Sula Vineyards, Trimbakeshwar Temple, and Nashik city points in one round-trip plan. Share your time preference and we can structure a practical route.",
  },
  {
    question: "Is there a minimum distance rule for round-trip billing?",
    answer:
      "Yes. Multi-day round-trip bookings follow a minimum 300 KM per day billing rule. If actual travel on a day is less than 300 KM, billing for that day is calculated on 300 KM.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Nashik Cab", path: "/pune-to-nashik-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToNashikCabPage() {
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
            <li className="text-zinc-900">Pune to Nashik Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Weekend and Devotional Intercity Travel
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Nashik Cab Service for Temple Trips, Vineyard Tours, and
            Comfortable Family Travel
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Looking for a dependable Pune to Nashik cab service with transparent
            pricing and professional support? We offer clean vehicles, verified
            drivers, and flexible one-way or round-trip plans for temple visits,
            weekend travel from Pune, business trips, and airport-connected
            journeys. Whether your destination is Nashik city, Trimbakeshwar
            Temple, Sula Vineyards, or a hotel on the outskirts, you get a
            practical booking process and a smoother road experience.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/pune-to-nashik-cab-hero.svg"
              alt="Pune to Nashik cab service for Trimbakeshwar Temple and Sula Vineyards travel"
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
              View Pricing Table
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="introduction">
            <h2 id="introduction" className="text-2xl font-semibold md:text-3xl">
              Introduction: Why Pune to Nashik by Cab Is a Smart Choice
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Nashik is a versatile destination. Some travelers visit for
                religious reasons, many families plan short vacations, and
                professionals use the route for corporate meetings and event
                travel. Because plans differ, travelers often prefer private cab
                transport over fixed public schedules. A direct cab gives better
                timing control, more comfort for long stretches, and easier
                point-to-point travel with luggage.
              </p>
              <p>
                Our Pune to Nashik cab service is built for this real-world
                demand. We cover pickup points across Pune, including Baner,
                Wakad, Hinjewadi, Kothrud, Hadapsar, Kharadi, Viman Nagar, and
                Pimpri-Chinchwad. We also handle Pune Airport pickup for
                outstation passengers who need quick onward travel without
                switching transport modes.
              </p>
              <p>
                Route use-cases are diverse. Devotees may head directly to
                Trimbakeshwar Temple. Couples and groups often plan a leisure
                day around Sula Vineyards. Friends and families frequently book
                weekend travel from Pune to unwind and return without self-drive
                stress. With proper cab planning, all these travel styles become
                easier, safer, and more time-efficient.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2 id="distance-time" className="text-2xl font-semibold md:text-3xl">
              Pune to Nashik Distance and Estimated Travel Time
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Nashik distance is usually in the 210 to 235 kilometer
                range depending on your exact pickup and drop points. For
                example, direct city-to-city travel may differ slightly from a
                route that includes Trimbakeshwar Temple or additional stops.
                Travel time commonly ranges between 4 and 6 hours, influenced by
                traffic conditions, weather, and halt duration.
              </p>
              <p>
                If you are planning weekend travel from Pune, departure timing
                has a major impact on your journey experience. Leaving before
                peak traffic can reduce delays and help you use the day better
                at your destination. For temple visits and vineyard itineraries,
                a driver-assisted schedule gives flexibility without the fatigue
                of long-distance self-driving.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Better Trip Planning for Nashik Route
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Start early on weekends to avoid city exit congestion.</li>
                <li>Share exact drop landmarks for accurate ETA planning.</li>
                <li>Plan halt points if traveling with elders or children.</li>
                <li>Keep return buffer when combining temple and leisure stops.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Pricing Table: Pune to Nashik Per-KM Fare Guide
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              The table below shows indicative fare calculations using standard
              intercity per-km rates. Final pricing depends on exact route,
              vehicle selection, timing, toll, parking, and applicable tax
              components. We share clear fare details before confirmation so you
              can book with complete visibility.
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
                      One Way Est. (230 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Round Trip Est. (460 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Recommended Use
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Sedan (Dzire/Etios class)
                    </td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">2,990 + extras</td>
                    <td className="px-4 py-3">5,980 + extras</td>
                    <td className="px-4 py-3">Couples, solo, light luggage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      SUV (Ertiga class)
                    </td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">4,140 + extras</td>
                    <td className="px-4 py-3">8,280 + extras</td>
                    <td className="px-4 py-3">Family groups and weekend plans</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Innova Crysta
                    </td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">5,060 + extras</td>
                    <td className="px-4 py-3">10,120 + extras</td>
                    <td className="px-4 py-3">Premium long-distance comfort</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Round Trip Billing Rule
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                For multi-day intercity bookings, a minimum 300 KM per day
                billing policy applies. If daily running is lower than 300 KM,
                that day is billed at the 300 KM minimum. This standard rule
                ensures fair vehicle reservation and driver allocation for your
                complete itinerary.
              </p>
            </div>
          </section>

          <section aria-labelledby="vehicle-options">
            <h2 id="vehicle-options" className="text-2xl font-semibold md:text-3xl">
              Vehicle Options for Temple, Vineyard, and Weekend Trips
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                The right cab category depends on group size, luggage, and the
                number of planned stops. Travelers visiting Trimbakeshwar Temple
                with elders usually prefer spacious seating and smoother ride
                quality. Small groups heading to Sula Vineyards may choose sedan
                or SUV based on comfort preferences and luggage volume.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Quick Selection Guide
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Sedan for cost-conscious city-to-city travel.</li>
                <li>SUV for family weekend travel from Pune.</li>
                <li>Crysta for premium comfort on full-day itineraries.</li>
                <li>
                  Airport-linked trips should account for check-in baggage space.
                </li>
              </ul>
              <p>
                If your route combines Pune Airport pickup, Trimbakeshwar
                darshan, and hotel check-in in Nashik, share all legs in advance
                so the vehicle selection and time planning stay accurate.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-choose-us">
            <h2 id="why-choose-us" className="text-2xl font-semibold md:text-3xl">
              Why Choose Our Pune to Nashik Cab Service
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Transparent Fare Sharing</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Get vehicle-wise fare clarity before confirmation with no
                  hidden surprises at the end of your trip.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Experienced Intercity Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Drivers are familiar with highway conditions, Nashik entries,
                  and stop planning for temple and leisure travelers.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Flexible Route Coverage</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  City drops, Trimbakeshwar Temple visits, Sula Vineyards plans,
                  and custom local stops can be coordinated in advance.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Practical Booking Support</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Quick quote sharing, proper trip briefing, and reliable
                  communication from pickup to final drop.
                </p>
              </div>
            </div>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              This combination of route experience and transparent process makes
              the service useful for both devotional and leisure travel. If your
              plan includes multiple stops over one or two days, we help you
              structure the trip to reduce stress and improve travel efficiency.
            </p>
          </section>

          <section aria-labelledby="booking-process">
            <h2 id="booking-process" className="text-2xl font-semibold md:text-3xl">
              Booking Process: Fast and Clear from Start to Finish
            </h2>
            <ol className="mt-4 space-y-3 text-base leading-8 text-zinc-700">
              <li>
                <strong>Step 1 - Share route plan:</strong> Pickup location,
                drop destination, date, time, and one-way or round-trip need.
              </li>
              <li>
                <strong>Step 2 - Receive fare options:</strong> Compare sedan,
                SUV, and Crysta rates with transparent charge components.
              </li>
              <li>
                <strong>Step 3 - Confirm vehicle:</strong> Choose the category
                that fits your passenger and luggage requirements.
              </li>
              <li>
                <strong>Step 4 - Driver assignment:</strong> Trip confirmation
                and driver details are shared before departure.
              </li>
              <li>
                <strong>Step 5 - Smooth execution:</strong> Ongoing support is
                available for route updates, stop changes, and return planning.
              </li>
            </ol>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              For weekend travel from Pune, early booking is recommended because
              demand is higher on Friday evenings and holiday mornings. Advance
              confirmation also helps secure preferred vehicle types.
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

          <section aria-labelledby="cta" className="rounded-2xl bg-zinc-900 p-6 md:p-10">
            <h2 id="cta" className="text-2xl font-semibold text-white md:text-3xl">
              Plan Your Pune to Nashik Trip with Confidence
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Book today for reliable pickup, transparent fare, and a smoother
              intercity ride. From Pune Airport pickup to temple darshan and
              vineyard weekend plans, we can help you choose the right cab and
              confirm your trip quickly.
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

          <aside aria-labelledby="related-routes" className="border-t border-zinc-200 pt-10">
            <h2 id="related-routes" className="text-2xl font-semibold md:text-3xl">
              Explore More Pune Outstation Routes
            </h2>
            <p className="mt-3 text-base leading-8 text-zinc-700">
              Compare similar intercity routes and choose the best option for
              your next trip:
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
                  href="/pune-to-shirdi-cab"
                  className="block rounded-lg border border-zinc-200 p-4 font-medium text-zinc-900 hover:border-zinc-400"
                >
                  Pune to Shirdi Cab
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
