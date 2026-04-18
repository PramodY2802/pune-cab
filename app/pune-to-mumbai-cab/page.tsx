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
  title: "Pune to Mumbai Cab Service",
  description:
    "Book a reliable Pune to Mumbai cab service for one way and round trip travel. Transparent per-km fares, clean cars, expert drivers, and on-time pickup from any Pune location.",
  path: "/pune-to-mumbai-cab",
});

const faqItems = [
  {
    question: "What is the fare for Pune to Mumbai cab service?",
    answer:
      "Fare depends on vehicle type, pickup point, trip type, and final billed kilometers. Sedan usually starts at 13 per km, SUV at 18 per km, and Innova Crysta at 22 per km. Toll, parking, and state tax are extra unless explicitly included in a package quote.",
  },
  {
    question: "Do you provide one way cab Pune to Mumbai?",
    answer:
      "Yes. We provide dedicated one way cab Pune to Mumbai options for airport drops, business travel, and family trips. One-way is ideal when you do not need the car to return with you on the same day.",
  },
  {
    question: "Can I book a round trip taxi Pune to Mumbai for the same day?",
    answer:
      "Yes, same-day and multi-day round trip taxi Pune to Mumbai bookings are available. Share your pickup time and return schedule while booking so we can assign the right driver and vehicle.",
  },
  {
    question: "How much time does Pune to Mumbai road travel usually take?",
    answer:
      "On most days, travel takes around 3.5 to 5.5 hours depending on route, traffic at city exits, weather, and toll queues. Weekend and holiday travel may take longer, so plan with a buffer.",
  },
  {
    question: "Are your drivers experienced for Mumbai city and airport routes?",
    answer:
      "Yes. Our drivers regularly operate the Pune-Mumbai corridor and are familiar with Mumbai airport terminals, business districts, and common intercity routes via expressway and highway.",
  },
  {
    question: "Is this an affordable cab Pune Mumbai option for families?",
    answer:
      "Yes. We provide practical vehicle options for different budgets, with transparent fare breakup and no hidden pricing surprises. You can choose sedan for value or larger options when luggage and comfort are priorities.",
  },
] as const;

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Pune to Mumbai Cab", path: "/pune-to-mumbai-cab" },
] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

export default function PuneToMumbaiCabPage() {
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
            <li className="text-zinc-900">Pune to Mumbai Cab</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            24x7 Intercity Booking
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Pune to Mumbai Cab Service for Comfortable, On-Time Outstation
            Travel
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-700 md:text-lg">
            Need a dependable Pune to Mumbai cab service for business, family
            travel, airport transfers, or one-way city drops? We provide
            punctual pickups, clean vehicles, trained drivers, and transparent
            pricing designed for real intercity travel needs. Whether you are
            booking an outstation taxi Pune Mumbai for the first time or you
            travel every week, this page gives you the details that matter:
            distance, travel time, per-km fare logic, vehicle choices, booking
            process, and answers to common questions.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/pune-to-mumbai-cab-hero.svg"
              alt="Pune to Mumbai cab service on expressway for airport and city transfers"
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
              View Fare Table
            </a>
          </div>
        </header>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="intro">
            <h2 id="intro" className="text-2xl font-semibold md:text-3xl">
              Introduction: Trusted Cab from Pune to Mumbai
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                The Pune-Mumbai corridor is one of the busiest travel routes in
                Maharashtra. Travelers use it for airport transfers, office
                meetings, medical visits, events, weekend plans, and family
                functions. Public transport can work for some trips, but many
                passengers prefer door-to-door comfort, reliable timing, and
                privacy. That is why a dedicated Pune to Mumbai cab service
                remains a practical and stress-free option.
              </p>
              <p>
                Our service is built for customers who want clean cars, polite
                chauffeurs, and a straightforward booking process. You can book
                an outstation taxi Pune Mumbai from any major Pune area
                including Kothrud, Baner, Hinjewadi, Wakad, Magarpatta,
                Hadapsar, Kharadi, Viman Nagar, Pimpri, Chinchwad, and nearby
                localities. We also arrange early morning and late-night
                pickups for time-sensitive trips.
              </p>
              <p>
                We regularly serve high-demand pickup and drop combinations such
                as Pune Airport to Mumbai Airport, Pune city to Navi Mumbai, and
                direct corporate travel to Andheri, Bandra, and Thane. This
                makes our outstation taxi Pune Mumbai option suitable for both
                planned trips and urgent business schedules.
              </p>
              <p>
                If you need a one way cab Pune to Mumbai, we can assign a
                direct drop vehicle and reduce unnecessary waiting. If you need
                return travel the same day or after a short stay, choose a
                round trip taxi Pune to Mumbai for convenience and scheduling
                flexibility. Our goal is simple: consistent service quality,
                predictable communication, and an affordable cab Pune Mumbai
                experience without hidden complications.
              </p>
            </div>
          </section>

          <section aria-labelledby="distance-time">
            <h2
              id="distance-time"
              className="text-2xl font-semibold md:text-3xl"
            >
              Distance and Travel Time from Pune to Mumbai
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Pune to Mumbai driving distance is typically between 150 and 170
                kilometers depending on pickup location, drop point, and chosen
                route. The Mumbai-Pune Expressway is usually preferred for speed
                and comfort, while alternate routes may be used based on
                traffic, road advisories, and destination within Mumbai city.
              </p>
              <p>
                Average road travel time is about 3.5 to 5.5 hours. Timing can
                shift during heavy office peak, monsoon visibility changes,
                weekend rush, festival movement, or major event traffic. For
                critical appointments, it is smart to start early and keep
                buffer time. A private outstation taxi Pune Mumbai gives better
                control over departure timing compared to fixed public schedules.
              </p>
              <p>
                For airport connectivity, many travelers choose one way cab Pune
                to Mumbai when heading to Mumbai Airport terminals, while return
                flyers and families often prefer a round trip taxi Pune to
                Mumbai with flexible waiting and return timing.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                Route Planning Tips for Better Travel
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Start before peak city traffic if your schedule allows.</li>
                <li>Share exact terminal or landmark for accurate ETA.</li>
                <li>Confirm luggage count before final vehicle assignment.</li>
                <li>
                  Choose one way cab Pune to Mumbai for direct drop efficiency.
                </li>
              </ul>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl font-semibold md:text-3xl">
              Pricing Table: Per-KM Fare for Pune to Mumbai Cabs
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Below is an indicative fare structure based on our standard per km
              rates used for intercity bookings. Final amount may vary by exact
              pickup-drop points, route conditions, waiting time, tolls, parking,
              and state taxes. Pricing is shared transparently before trip
              confirmation so you can choose the right option confidently.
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
                      One Way Est. (170 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Round Trip Est. (340 KM)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Ideal For
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white text-zinc-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Sedan (Dzire/Etios class)
                    </td>
                    <td className="px-4 py-3">13 / KM</td>
                    <td className="px-4 py-3">2,210 + extras</td>
                    <td className="px-4 py-3">4,420 + extras</td>
                    <td className="px-4 py-3">Budget couples, solo travel</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      SUV (Ertiga class)
                    </td>
                    <td className="px-4 py-3">18 / KM</td>
                    <td className="px-4 py-3">3,060 + extras</td>
                    <td className="px-4 py-3">6,120 + extras</td>
                    <td className="px-4 py-3">Family and moderate luggage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      Innova Crysta
                    </td>
                    <td className="px-4 py-3">22 / KM</td>
                    <td className="px-4 py-3">3,740 + extras</td>
                    <td className="px-4 py-3">7,480 + extras</td>
                    <td className="px-4 py-3">Premium comfort and groups</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-zinc-600">
              Note: The above table helps compare vehicle economics quickly.
              Final quote includes trip specifics and is shared before booking.
              This keeps your affordable cab Pune Mumbai plan clear and
              predictable.
            </p>
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
              <h3 className="text-lg font-semibold text-zinc-900">
                300 KM Per Day Round Trip Billing Rule
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">
                For a round trip taxi Pune to Mumbai, standard intercity billing
                follows a minimum 300 KM per day rule for multi-day usage. If
                actual driven distance is lower on a given day, billing is
                calculated on 300 KM for that day. This policy helps allocate
                vehicle and driver availability fairly for reserved round-trip
                schedules.
              </p>
            </div>
          </section>

          <section aria-labelledby="vehicle-options">
            <h2 id="vehicle-options" className="text-2xl font-semibold md:text-3xl">
              Vehicle Options for Every Travel Need
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Choosing the right car affects comfort, luggage fit, and total
                travel value. For light travel, sedan cars are cost-efficient
                and suitable for passengers who prioritize affordability. For
                mixed city and highway comfort with extra seats, SUVs are a
                strong option. For premium space, smooth suspension, and long
                ride comfort, Innova Crysta is commonly preferred.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-zinc-900">
                How to Select the Best Cab Type
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>1-3 travelers with light bags: Sedan is usually enough.</li>
                <li>4-6 travelers or more luggage: SUV category works well.</li>
                <li>
                  Senior citizens or premium travel preference: Crysta is ideal.
                </li>
                <li>
                  Airport drop with multiple suitcases: choose higher boot space.
                </li>
              </ul>
              <p>
                If you are unsure, share the passenger count, luggage details,
                and trip schedule. We suggest the most practical option instead
                of overpricing you into an unnecessary category.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-choose-us">
            <h2 id="why-choose-us" className="text-2xl font-semibold md:text-3xl">
              Why Choose Our Pune to Mumbai Cab Service
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Transparent Fare Logic</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Per-km pricing is shared clearly with extra charge details so
                  you can compare options without confusion.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">On-Time Pickup Focus</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  We prioritize punctual departures for airport drops, office
                  meetings, and urgent travel schedules.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Experienced Highway Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Drivers are familiar with regular Pune-Mumbai intercity routes,
                  traffic behavior, and practical stop planning.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">One-Way and Round-Trip Support</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  From one way cab Pune to Mumbai to return travel packages, we
                  support the trip style that best fits your plan.
                </p>
              </div>
            </div>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              When customers compare options online, they usually look for
              reliability first, then fare value. Our service model balances
              both. You get a dependable outstation taxi Pune Mumbai with a
              practical quote and responsive support from booking to drop.
              Whether you are planning a one way cab Pune to Mumbai or a
              weekend round trip taxi Pune to Mumbai, the service remains
              consistent and professionally managed.
            </p>
          </section>

          <section aria-labelledby="booking-process">
            <h2 id="booking-process" className="text-2xl font-semibold md:text-3xl">
              Booking Process: Quick, Clear, and Confirmed
            </h2>
            <ol className="mt-4 space-y-3 text-base leading-8 text-zinc-700">
              <li>
                <strong>Step 1 - Share trip details:</strong> Pickup area,
                drop location in Mumbai, date, time, and one-way/round-trip
                preference.
              </li>
              <li>
                <strong>Step 2 - Receive quote:</strong> You get vehicle-wise
                fare options with per-km clarity and extra charge policy.
              </li>
              <li>
                <strong>Step 3 - Confirm vehicle:</strong> Select sedan, SUV,
                or Crysta based on group size and budget.
              </li>
              <li>
                <strong>Step 4 - Trip assignment:</strong> Driver and car
                details are shared before departure.
              </li>
              <li>
                <strong>Step 5 - Travel with live coordination:</strong> We
                stay available during your journey for route and schedule
                support.
              </li>
            </ol>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              This process is designed for speed and confidence, especially for
              urgent airport transfers and business travel. If you need a round
              trip taxi Pune to Mumbai with waiting time, we align trip details
              in advance so the return leg stays smooth.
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
              Ready to Book Your Pune to Mumbai Cab?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Book now for punctual pickup, transparent fare, and verified
              intercity support. Whether you need an affordable cab Pune Mumbai
              for a one-way drop or a full round trip taxi Pune to Mumbai, we
              can share a fast quote and confirm the best vehicle for your
              schedule.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Request a Callback
              </Link>
              <a
                href="#faq-heading"
                className="rounded-lg border border-zinc-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-300"
              >
                Read FAQs First
              </a>
            </div>
          </section>

          <aside aria-labelledby="related-routes" className="border-t border-zinc-200 pt-10">
            <h2 id="related-routes" className="text-2xl font-semibold md:text-3xl">
              Explore Other Popular Pune Outstation Routes
            </h2>
            <p className="mt-3 text-base leading-8 text-zinc-700">
              If you are comparing intercity options, check these route pages
              for travel details and fare planning:
            </p>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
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
