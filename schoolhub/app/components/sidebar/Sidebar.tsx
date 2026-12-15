"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItems {
  name: string;
  href: string;
}

export default function SideBar({ tabs }: { tabs: NavItems[] }) {
  const pathName = usePathname();

  return (
    <aside className="py-5 px-4 flex-[0_0_232px]">
      <nav className="flex flex-col gap-4">
        {tabs.map((tab) => {
          const isActive = tab.href === pathName;

          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`min-h-11 rounded-md flex items-center font-semibold py-0 px-3 cursor-pointer ${isActive ? "bg-(--ink) text-white" : "bg-transparent text-(--ink)"}`}
            >
              {tab.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
