import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <svg viewBox="0 0 32 40" className="h-9 w-auto" aria-hidden="true">
        <path
          d="M16 1c7.700 9 14 15.700 14 23.500a14 14 0 0 1-28 0C2 16.700 8.300 10 16 1Z"
          fill="#c4122f"
        />
        <path
          d="M7.500 25.500h4.300l3-6.500 3.900 11 2.500-4.500h3.300"
          fill="none"
          stroke="#fff"
          strokeWidth="2.400"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-lg leading-[1.1] font-bold">
        FatickChari
        <br />
        Blood-Seba
      </span>
    </Link>
  );
}
