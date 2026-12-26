import Link from "next/link";

const links = [
  { href: "/donation-requests", label: "Donation requests" },
  { href: "/search", label: "Search donors" },
  { href: "/register", label: "Join as a donor" },
  { href: "/#contact", label: "Contact us" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.600fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold text-white">FatickChari Blood-Seba</p>
          <p className="mt-3 max-w-md leading-relaxed">
            Connecting people who need blood with donors in the same upazila, across all 64
            districts of Bangladesh.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl border-t border-white/15 px-4 py-5 text-sm sm:px-6">
        In an emergency, call 999 or go to the nearest hospital first.
      </p>
    </footer>
  );
}
