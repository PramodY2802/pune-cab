import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-lg font-semibold text-zinc-900 sm:text-xl">
          Outstation Cab
        </Link>
        <nav className="flex w-full flex-wrap gap-x-4 gap-y-2 text-sm sm:w-auto sm:gap-6">
          <Link href="/" className="text-zinc-600 transition hover:text-zinc-900">
            Home
          </Link>
          <Link
            href="/pune-to-mumbai-cab"
            className="text-zinc-600 transition hover:text-zinc-900"
          >
            Pune to Mumbai
          </Link>
          <Link
            href="/pune-to-nashik-cab"
            className="text-zinc-600 transition hover:text-zinc-900"
          >
            Pune to Nashik
          </Link>
          <Link
            href="/pune-to-shirdi-cab"
            className="text-zinc-600 transition hover:text-zinc-900"
          >
            Pune to Shirdi
          </Link>
        </nav>
      </div>
    </header>
  );
}
