import Link from "next/link";

const navLinks = [
  { label: "Who it is for", href: "#who-is-it-for" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
];

export default function Header() {
  return (
    <header className="bg-white">
      <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-6xl mx-auto px-4 sm:px-6 py-2">
        <Link href="/" className="font-bold text-xl">
          SchoolHub
        </Link>

        <nav className="flex flex-row items-center gap-5">
          {navLinks.map((navLink) => (
            <Link
              href={navLink.href}
              className="font-medium cursor-pointer hover:text-(--accent)"
              key={navLink.label}
            >
              {navLink.label}
            </Link>
          ))}

          <Link
            href="/login"
            className="border-[1.5px] border-black rounded-md flex items-center px-5 h-11 font-semibold cursor-pointer hover:bg-(--fill)"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
