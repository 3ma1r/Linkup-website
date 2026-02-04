import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0f14] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="LinkUp logo"
            width={36}
            height={36}
            className="rounded-xl"
          />
          <div>
            <div className="text-sm font-semibold">LinkUp</div>
            <div className="text-xs text-white/60">Find your perfect team</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/60">
          {["Privacy", "Terms", "Careers", "Contact"].map((item) => (
            <Link key={item} href="#" className="hover:text-white">
              {item}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3 text-sm text-white/60">
          {["Twitter", "LinkedIn", "Dribbble"].map((item) => (
            <Link key={item} href="#" className="hover:text-white">
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
