import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { site } from "@/lib/site";

const links = [
  { href: "/donation-requests", label: "Donation requests" },
  { href: "/search", label: "Search donors" },
  { href: "/register", label: "Join as a donor" },
  { href: "/#contact", label: "Contact us" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="wrap pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-[1fr_auto]">
          <div>
            <span className="text-white">
              <Logo />
            </span>
            <p className="mt-5 max-w-md leading-relaxed">
              Connecting people who need blood with donors in the same upazila, across all 64
              districts of Bangladesh.
            </p>
            {site.phone && (
              <a href={`tel:${site.phone}`} className="mt-4 inline-block text-white hover:underline">
                {site.phone}
              </a>
            )}
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-x-16 gap-y-3 sm:grid-cols-2">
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
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-6 pr-0 text-sm sm:pr-52">
          <p>In an emergency, call 999 or go to the nearest hospital first.</p>
          <p>
            Map data:{" "}
            <a href="https://www.geoboundaries.org" className="underline hover:text-white">
              geoBoundaries
            </a>
            , CC BY 4.0
          </p>
        </div>
      </div>
    </footer>
  );
}
