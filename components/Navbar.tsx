import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Smart matching", href: "#smart-matching" },
  { label: "FAQ", href: "#faq" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0b0f14]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#overview" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="LinkUp logo"
            width={40}
            height={40}
            className="rounded-xl"
            priority
          />
          <span className="text-lg font-semibold tracking-tight">LinkUp</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-white/20 px-4 py-2 text-sm text-white/70 transition hover:text-white md:inline-flex">
            View Demo
          </button>
          <button className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-dark">
            Join Waitlist
          </button>
        </div>
      </div>
    </header>
  );
}
