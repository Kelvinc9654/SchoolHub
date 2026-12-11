import Link from "next/link";

export default function Banner() {
  return (
    <section className="border border-(--border-color)">
      <div className="flex flex-col md:flex-row gap-12 py-18 w-full max-w-6xl m-auto px-4 sm:px-6">
        <div className="flex flex-col gap-6 items-start w-105">
          <p className="inline-block border border-(--mute) py-0.5 px-2.5 rounded-full text-xs text-(--mute) bg-white">
            Built for many schools, one login
          </p>
          <h1 className="font-bold text-[52px] leading-[1.1]">
            Grades, classes, and families in one place{" "}
          </h1>
          <p className="text-[18px] text-(--mute)">
            Teachers enter grades once. Students and parents see them right
            away. Admins keep every school organized.
          </p>

          <div className="flex flex-row gap-2.5">
            <Link
              href="/login"
              className="border-[1.5px] rounded-md px-5 min-h-11 font-semibold cursor-pointer bg-(--accent) 
              border-(--accent) text-white flex items-center"
            >
              Sign in
            </Link>
            <Link
              href="/"
              className="border-[1.5px] rounded-md px-5 min-h-11 font-semibold cursor-pointer bg-white flex items-center"
            >
              Try a demo account
            </Link>
          </div>
        </div>

        <div className="border-[1.5px] border-dashed rounded-lg bg-(--fill) flex items-center justify-center text-[13px] flex-[1_1_420]">
          Temporary filler
        </div>
      </div>
    </section>
  );
}
