import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import DynamicVehiclePricing from "@/components/DynamicVehiclePricing";
import {
  createBreadcrumbSchema,
  createFAQSchema,
  createPageMetadata,
} from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "Outstation Cab Service in Pune",
  description:
    "Book Outstation Cab Service in Pune for one-way and round-trip travel across Maharashtra. Transparent per-km rates, Pune Airport pickup, AC and Non AC options, and quick WhatsApp booking support.",
  path: "/",
});

const routeLinks = [
  {
    href: "/pune-to-mumbai-cab",
    label: "Pune to Mumbai Cab",
    summary:
      "Fast and reliable intercity rides for business travel, family visits, and Mumbai Airport transfers.",
  },
  {
    href: "/pune-to-nashik-cab",
    label: "Pune to Nashik Cab",
    summary:
      "Ideal for weekend plans, Trimbakeshwar Temple travel, and Sula Vineyards day trips.",
  },
  {
    href: "/pune-to-shirdi-cab",
    label: "Pune to Shirdi Cab",
    summary:
      "Comfortable temple travel for Sai Baba darshan with family-friendly pickup and return options.",
  },
  {
    href: "/pune-to-kolhapur-cab",
    label: "Pune to Kolhapur Cab",
    summary:
      "Practical long-route travel for devotional, business, and hometown visits from Pune.",
  },
  {
    href: "/pune-to-solapur-cab",
    label: "Pune to Solapur Cab",
    summary:
      "Reliable outstation option for urgent travel schedules and planned family itineraries.",
  },
  {
    href: "/pune-to-sangli-cab",
    label: "Pune to Sangli Cab",
    summary:
      "Cost-effective intercity rides with flexible one-way and return-trip booking windows.",
  },
  {
    href: "/pune-to-aurangabad-cab",
    label: "Pune to Aurangabad Cab",
    summary:
      "Suitable for city travel, heritage visits, and multi-stop road journeys with driver support.",
  },
] as const;

const faqItems = [
  {
    question: "What is your Outstation Cab Service in Pune pricing model?",
    answer:
      "We follow a transparent per-km model based on vehicle type. Sedan starts around 13 per km, SUV around 18 per km, Innova Crysta around 22 per km, and 17-seater options are quoted based on route and duration. Toll, parking, and applicable state taxes are added as per actuals unless included in a package quote.",
  },
  {
    question: "Do you provide one-way and round-trip outstation cabs from Pune?",
    answer:
      "Yes. We provide both one-way and round-trip outstation services from Pune. One-way is ideal for direct city drop. Round-trip is best for same-day return, multi-day family plans, and business schedules where timing flexibility matters.",
  },
  {
    question: "Do you offer Pune Airport pickup for outstation routes?",
    answer:
      "Yes. Pune Airport pickup is available for all major routes. Share your flight number and arrival timing so we can align driver reporting and minimize waiting time after landing.",
  },
  {
    question: "Do you provide AC and Non AC vehicle options?",
    answer:
      "Yes. AC cabs are the most preferred for comfort on long-distance travel. Non AC options can also be arranged for select categories based on route, weather, and availability when requested during booking.",
  },
  {
    question: "What is the 300 KM per day round-trip billing rule?",
    answer:
      "For multi-day round-trip bookings, minimum billing is 300 KM per day. If actual running on a day is lower, billing for that day is calculated on 300 KM. This is a standard intercity reservation rule for vehicle and driver allocation.",
  },
  {
    question: "How early should I book outstation cab service in Pune?",
    answer:
      "For weekend and peak holiday travel, booking 24 to 48 hours in advance is recommended. For urgent same-day trips, we still try to arrange vehicles based on live availability and route demand.",
  },
  {
    question: "Can I book through WhatsApp?",
    answer:
      "Yes. You can share pickup, destination, date, and passenger details on WhatsApp to receive quick fare options and confirmation steps.",
  },
] as const;

const breadcrumbItems = [{ name: "Home", path: "/" }] as const;

const faqSchema = createFAQSchema(faqItems);
const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://puneoutstationcab.com/#localbusiness",
  name: "Outstation Cab Service in Pune",
  url: "https://puneoutstationcab.com",
  image: "https://puneoutstationcab.com/outstation-cab-pune-hero.svg",
  areaServed: ["Pune", "Maharashtra"],
  serviceType: "Outstation Taxi Service",
  priceRange: "INR",
  telephone: "+91-99999-99999",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
};

export default function HomePage() {
  return (
    <article className="bg-white pb-24 text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-600">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="text-zinc-900">Home</li>
          </ol>
        </nav>

        <header className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
          <p className="mb-3 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            24x7 Intercity Cab Booking
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Outstation Cab Service in Pune for One Way, Round Trip, and Airport
            Transfers
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-700">
            Need dependable intercity travel without the stress of changing
            buses, fixed schedules, or last-minute fare confusion? Our Outstation
            Cab Service in Pune is designed for real travel needs: punctual
            pickups, clear pricing, trained drivers, and clean cars for family,
            corporate, devotional, and weekend road journeys. From short notice
            travel to pre-planned trips, we help you book faster and travel
            smarter.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <Image
              src="/outstation-cab-pune-hero.svg"
              alt="Outstation Cab Service in Pune with comfortable intercity taxi options"
              width={1200}
              height={630}
              priority
              className="h-auto w-full"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/919999999999?text=Hi%2C%20I%20want%20to%20book%20an%20outstation%20cab%20from%20Pune."
              className="rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Book on WhatsApp
            </a>
            <a
              href="tel:+919999999999"
              className="rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-500"
            >
              Call for Instant Quote
            </a>
          </div>
        </header>

        <div className="mt-8">
          <LeadForm />
        </div>

        <main className="mt-10 space-y-12 md:mt-14">
          <section aria-labelledby="service-overview">
            <h2 id="service-overview" className="text-2xl font-semibold md:text-3xl">
              Service Overview: Built for Real Outstation Travel from Pune
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                Intercity travel is rarely just point-to-point. You may have an
                early flight, family members traveling together, important
                meetings, temple timing, or return plans that change during the
                day. Our service is structured around this reality. Instead of
                one-size-fits-all booking, we help you choose the right vehicle,
                correct trip type, and practical schedule based on your route.
              </p>
              <p>
                We provide one-way drops, same-day returns, and multi-day
                round-trip service from all major Pune areas including Baner,
                Wakad, Hinjewadi, Kothrud, Hadapsar, Magarpatta, Kharadi, Viman
                Nagar, and Pimpri-Chinchwad. Pune Airport pickup is available
                for passengers who land and want immediate onward intercity
                transfer without waiting for local transit connections.
              </p>
              <p>
                Our approach is conversion-focused because travel decisions are
                urgent and practical. Customers need fast response, fare
                transparency, and confidence that the assigned cab will arrive
                on time. That is exactly where we focus: clear communication,
                reliable driver assignment, and trip execution that respects your
                schedule.
              </p>
            </div>
          </section>

          <section aria-labelledby="popular-routes">
            <h2 id="popular-routes" className="text-2xl font-semibold md:text-3xl">
              Popular Outstation Routes from Pune
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Explore our most-booked routes and choose the page that matches
              your destination. Every route page includes travel context, fare
              guidance, and booking-focused information.
            </p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {routeLinks.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="block h-full rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-400"
                  >
                    <h3 className="text-lg font-semibold text-zinc-900">
                      {route.label}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-700">
                      {route.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="vehicle-categories">
            <h2 id="vehicle-categories" className="text-2xl font-semibold md:text-3xl">
              Vehicle Categories for Every Budget and Group Size
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Sedan</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Best for solo travelers, couples, and light-luggage trips.
                  Ideal when you want value-focused intercity travel.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">SUV</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Suitable for small families and groups that need extra seating
                  and luggage flexibility on medium and long routes.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Innova / Crysta</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Preferred for premium ride comfort, elderly passengers, and
                  long-distance highway journeys.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">17 Seater</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Practical for group movement, events, pilgrimage tours, and
                  team travel where one-vehicle coordination is important.
                </p>
              </article>
            </div>
          </section>

          <section aria-labelledby="pricing">
            <h2 id="pricing" className="text-2xl font-semibold md:text-3xl">
              Transparent Pricing You Can Verify Before Booking
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              We keep pricing simple and visible. Instead of hidden conditions,
              fare is shared with clear assumptions so customers can decide
              quickly. Final quote depends on route, distance slab, timing, and
              trip type. Below is an indicative per-km guide:
            </p>
            <DynamicVehiclePricing />
            <p className="mt-4 text-sm leading-7 text-zinc-600">
              Note: Toll, parking, state tax, and waiting are billed as
              applicable unless included in a package quotation.
            </p>
          </section>

          <section aria-labelledby="rule-300km">
            <h2 id="rule-300km" className="text-2xl font-semibold md:text-3xl">
              300 KM Per Day Rule for Round Trip Billing
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                A common confusion in outstation bookings is round-trip billing.
                For multi-day reservations, intercity operations follow a minimum
                300 KM per day billing rule. This means if daily usage is below
                300 KM, the day is still billed at 300 KM. The policy is not a
                hidden charge; it is an industry-standard reservation model.
              </p>
              <p>
                Why it exists: when a cab and driver are blocked for your trip,
                they cannot accept other route assignments for that time period.
                Minimum daily billing keeps allocation viable and service quality
                stable. We explain this clearly before booking so you can choose
                one-way or round-trip confidently.
              </p>
            </div>
          </section>

          <section aria-labelledby="trip-types">
            <h2 id="trip-types" className="text-2xl font-semibold md:text-3xl">
              One Way and Round Trip: Which Option Should You Choose?
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
              <p>
                One-way booking is ideal when your plan is simple: pickup from
                Pune and direct drop to another city, station, or airport. It is
                efficient for relocations, business meetings, and onward travel
                where return is not required on the same day.
              </p>
              <p>
                Round trip works better when timing is uncertain or return is
                confirmed. Families on weekend travel from Pune, corporate teams
                with same-day meetings, and pilgrimage travelers with multiple
                halts often prefer round trip for flexibility. We help you select
                the model that gives the best balance of budget, comfort, and
                schedule reliability.
              </p>
            </div>
          </section>

          <section aria-labelledby="ac-nonac">
            <h2 id="ac-nonac" className="text-2xl font-semibold md:text-3xl">
              AC and Non AC Cab Options
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              AC vehicles are the default recommendation for long routes due to
              comfort, heat protection, and reduced travel fatigue. Non AC
              options are also available in select categories and can be arranged
              on request based on destination and climate conditions. During
              booking, mention your preference clearly so quote and assignment
              match your expectation.
            </p>
          </section>

          <section aria-labelledby="airport-pickup">
            <h2 id="airport-pickup" className="text-2xl font-semibold md:text-3xl">
              Pune Airport Pickup for Seamless Outstation Transfers
            </h2>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              Pune Airport pickup is available across all major outstation
              routes. This is especially useful for travelers arriving from other
              cities who want a direct transfer to destinations like Mumbai,
              Nashik, Shirdi, Kolhapur, Solapur, Sangli, or Aurangabad. Share
              your arrival details and we coordinate reporting time to keep your
              post-flight transfer efficient and stress-free.
            </p>
          </section>

          <section aria-labelledby="why-us">
            <h2 id="why-us" className="text-2xl font-semibold md:text-3xl">
              Why Customers Choose Us for Outstation Cab Service in Pune
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Fast Quote Turnaround</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Quick response on call and WhatsApp so you can decide without
                  waiting for long callbacks.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Transparent Communication</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Clear fare components, trip assumptions, and route planning
                  details before final confirmation.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Verified Drivers</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Experienced intercity drivers with practical route familiarity
                  and punctual pickup focus.
                </p>
              </article>
              <article className="rounded-xl border border-zinc-200 p-5">
                <h3 className="text-lg font-semibold">Conversion-First Support</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">
                  Booking process optimized to move from inquiry to confirmation
                  quickly with minimal friction.
                </p>
              </article>
            </div>
          </section>

          <section aria-labelledby="whatsapp-cta" className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
            <h2 id="whatsapp-cta" className="text-2xl font-semibold md:text-3xl">
              WhatsApp Booking: Share Route and Get Quote in Minutes
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-700">
              Prefer text-based booking? Send pickup location, destination,
              travel date, time, and passenger count on WhatsApp. Our team
              responds with vehicle options and pricing so you can confirm
              quickly without long back-and-forth calls.
            </p>
            <div className="mt-6">
              <a
                href="https://wa.me/919999999999?text=Hi%2C%20please%20share%20best%20outstation%20cab%20fare%20from%20Pune."
                className="inline-flex rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Chat on WhatsApp
              </a>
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

          <section aria-labelledby="final-cta" className="rounded-2xl bg-zinc-900 p-6 md:p-10">
            <h2 id="final-cta" className="text-2xl font-semibold text-white md:text-3xl">
              Ready to Book Outstation Cab Service in Pune?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
              Get reliable pickup, vehicle options that fit your trip, and a
              transparent quote before you confirm. Whether your travel is
              urgent, weekend-based, devotional, or business-critical, we are
              ready to assign the right outstation cab from Pune.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+919999999999"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919999999999?text=Hi%2C%20I%20want%20to%20book%20an%20outstation%20cab%20from%20Pune."
                className="rounded-lg border border-zinc-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-300"
              >
                WhatsApp Now
              </a>
            </div>
          </section>
        </main>
      </div>

      <aside className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <p className="text-sm font-medium text-zinc-800">
            Need instant booking support?
          </p>
          <div className="flex gap-2">
            <a
              href="tel:+919999999999"
              className="rounded-md bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 md:text-sm"
            >
              Call
            </a>
            <a
              href="https://wa.me/919999999999?text=Hi%2C%20please%20book%20my%20outstation%20cab%20from%20Pune."
              className="rounded-md border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:border-zinc-500 md:text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </article>
  );
}
