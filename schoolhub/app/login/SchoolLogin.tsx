function SchoolCard({ name, location }: { name: string; location: string }) {
  return (
    <div className="border-[1.5px] rounded-lg border-(--border-color) flex items-center justify-between gap-3.5 p-4 bg-white">
      <div className="flex flex-row gap-4">
        <div className="border-[1.5] border-dashed border-(--border-color) rounded-lg flex items-center justify-center color-(--mute) text-[13px] w-12 h-12 bg-(--fill)">
          {/* <img src="asdf" /> */}
        </div>

        <div className="flex flex-col gap-0.5">
          <p className="text-[17px] font-bold">{name}</p>
          <p className="text-(--mute) text-[14px]">{location}</p>
        </div>
      </div>

      <button
        className="inline-flex items-center justify-center py-0 px-5 
        border-[1.5px] border-(--accent) rounded-md font-semibold text-[15px] cursor-pointer 
        bg-(--accent) text-white min-h-11"
      >
        Select
      </button>
    </div>
  );
}

export default function SchoolLogin() {
  return (
    <div className="bg-(--primary-color) flex flex-col justify-center gap-6 py-14 px-100 h-screen">
      <div className="flex flex-col gap-2.5 items-start">
        <p className="inline-block border border-(--mute) rounded-full py-0.5 px-2.5 text-[12px] bg-white">
          Step 1 of 2
        </p>
        <h2 className="text-[32px] font-bold leading-[1.2]">
          Choose your school
        </h2>
        <p className="m-0 text-(--mute) leading-normal">
          Pick the school you belong to. You will sign in on the next screen
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="school-input" className="font-semibold text-[14px]">
          Find your school
        </label>
        <input
          type="text"
          id="school-input"
          name="school-input"
          placeholder="Search by school name"
          className="border-[1.5px] rounded-md border-(--border-color) py-0 px-3 bg-white h-11 text-[15px]"
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-[12px] font-semibold text-(--mute) tracking-[.08em]">
          SCHOOLS ON SCHOOLHUB
        </p>
        <div className="flex flex-col gap-3">
          <SchoolCard name="Example School" location="some address" />
          <SchoolCard name="Example School" location="random address" />
        </div>
      </div>
    </div>
  );
}
