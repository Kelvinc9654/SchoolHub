"use client";

import Link from "next/link";

export default function Header() {
  return (
    <div className="flex flex-row justify-between items-center px-(--landing-page-padding) py-2.5">
      <div className="flex items-center gap-2.5">
        <p className="font-bold text-xl">SchoolHub</p>
      </div>
      <div className="flex flex-row items-center gap-5">
        <Link
          href="#who-is-it-for"
          className="font-medium cursor-pointer hover:text-(--accent)"
        >
          Who it is for
        </Link>
        <Link
          href="#features"
          className="font-medium cursor-pointer hover:text-(--accent)"
        >
          Features
        </Link>
        <Link
          href="#demo"
          className="font-medium cursor-pointer hover:text-(--accent)"
        >
          Demo
        </Link>
        <button className="border-[1.5px] border-black rounded-md px-5 h-11 font-semibold cursor-pointer hover:bg-(--fill)">
          Sign in
        </button>
      </div>
    </div>
  );
}
