import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-zinc-600">
            © {new Date().getFullYear()} Outstation Cab Service
          </span>
          <nav className="flex flex-wrap gap-4 text-sm">
            <Link
              href="/pune-to-mumbai-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Mumbai
            </Link>
            <Link
              href="/pune-to-nashik-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Nashik
            </Link>
            <Link
              href="/pune-to-shirdi-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Shirdi
            </Link>
            <Link
              href="/pune-to-kolhapur-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Kolhapur
            </Link>
            <Link
              href="/pune-to-solapur-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Solapur
            </Link>
            <Link
              href="/pune-to-sangli-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Sangli
            </Link>
            <Link
              href="/pune-to-aurangabad-cab"
              className="text-zinc-600 hover:text-zinc-900"
            >
              Pune to Aurangabad
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
