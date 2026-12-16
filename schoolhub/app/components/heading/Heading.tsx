import Link from "next/link";

function NameLogo() {
  return (
    <div className="flex items-center gap-2 text-(--ink) font-bold text-lg">
      <img src="./logo.png" alt="Logo" className="w-10 h-10 " />
      <h3>School Hub</h3>
    </div>
  );
}

export default function Heading() {
  return (
    <div className="bg-white border-b-[1.5px] border-b-(--border-color) flex flex-wrap justify-between items-center gap-y-2 gap-x-5 py-2.5 px-6">
      <div className="flex gap-10">
        <NameLogo />
        <p className="inline-flex items-center justify-center px-5 border-[1.5px] border-(--border-color) rounded-md cursor-pointer">
          Temporary School Name
        </p>
      </div>

      <div className="flex ml-auto gap-3.5">
        <div className="flex gap-2.5">
          <p className="border-[1.5px] border-(--border-color) rounded-full bg-(--fill) flex items-center justify-center text-[13px] w-9 h-9">
            JD
          </p>
          <div className="text-[14px]">
            <p className="font-bold">Student Name</p>
            <p className="text-(--mute)">Status</p>
          </div>
        </div>

        <Link
          href=""
          className="inline-flex items-center justify-center px-5 border-[1.5px] border-(--ink) rounded-md font-semibold cursor-pointer min-h-10 hover:bg-(--fill)"
        >
          Sign out
        </Link>
      </div>
    </div>
  );
}
