"use client";

import Link from "next/link";

export default function Banner() {
  return (
    <div className="bg-(--primary-color) flex flex-row gap-12 px-(--landing-page-padding) py-18 border border-(--border-color)">
      <div className="flex flex-col gap-6 items-start w-105">
        <p className="inline-block border border-(--mute) py-0.5 px-2.5 rounded-full text-xs text-(--mute) bg-white">
          Built for many schools, on login
        </p>
        <p className="font-bold text-[52px] leading-[1.1]">
          Grades, classes, and families in one place{" "}
        </p>
        <p className="text-[18px] text-(--mute)">
          Teachers enter grades once. Students and parents see them right away.
          Admins keep every school organized.
        </p>

        <div className="flex flex-row gap-2.5">
          <button
            className="border-[1.5px] rounded-md px-5 min-h-11 
            font-semibold cursor-pointer bg-(--accent) border-(--accent) text-white"
          >
            Sign in
          </button>
          <button
            className="border-[1.5px] rounded-md px-5 min-h-11 
            font-semibold cursor-pointer bg-white"
          >
            <Link href="#demo">Try a demo account</Link>
          </button>
        </div>
      </div>

      <div className="border-[1.5px] border-dashed rounded-lg bg-(--fill) flex items-center justify-center text-[13px] flex-[1_1_420]">
        Temporary filler
      </div>
    </div>
  );
}
