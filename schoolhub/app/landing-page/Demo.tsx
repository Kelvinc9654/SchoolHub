"use client";

export default function Demo() {
  return (
    <div
      id="demo"
      className="border-[1.5px] border-(--border-color) rounded-lg flex items-center p-10 gap-y-6 gap-x-10 bg-(--fill) px-(--landing-page-padding)"
    >
      <div className="flex flex-col">
        <p className="text-[32px] font-bold">Explore with demo data</p>
        <p className="text-(--mute)">
          Every account here uses fake data. No sign-up needed
        </p>
      </div>

      <div className="grid grid-cols-2 grid-rows-2 gap-3">
        <button
          className="inline-flex items-center justify-center min-h-11 px-5 border-[1.5px] rounded-md 
          font-semibold text-[15px] cursor-pointer bg-(--accent) border-(--accent) text-white"
        >
          Demo as student
        </button>
        <button
          className="inline-flex items-center justify-center min-h-11 px-5 border-[1.5px] rounded-md 
          font-semibold text-[15px] cursor-pointer bg-white border-(--ink)"
        >
          Demo as parent
        </button>
        <button
          className="inline-flex items-center justify-center min-h-11 px-5 border-[1.5px] rounded-md 
          font-semibold text-[15px] cursor-pointer bg-white border-(--ink)"
        >
          Demo as teacher
        </button>
        <button
          className="inline-flex items-center justify-center min-h-11 px-5 border-[1.5px] rounded-md 
          font-semibold text-[15px] cursor-pointer bg-white border-(--ink)"
        >
          Demo as admin
        </button>
      </div>
    </div>
  );
}
