"use client";

export default function Header() {
  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex items-center gap-2.5">
        {/* <img src="logo.png" className="h-full w-full object-cover border-2" /> */}
        <p className="font-bold text-xl">SchoolHub</p>
      </div>
      <div className="flex flex-row items-center gap-5">
        <p>Who it is for</p>
        <p>Features</p>
        <p>Demo</p>
        <button className="border-2 border-black rounded-md px-5 h-11">
          Sign in
        </button>
      </div>
    </div>
  );
}
