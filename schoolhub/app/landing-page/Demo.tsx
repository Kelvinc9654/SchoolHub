import Link from "next/link";

const demoAccounts = [
  { label: "Demo as student", href: "/" },
  { label: "Demo as parent", href: "/" },
  { label: "Demo as teacher", href: "/" },
  { label: "Demo as admin", href: "/" },
];

export default function Demo() {
  return (
    <section
      id="demo"
      className="border-[1.5px] border-(--border-color) rounded-lg p-10 bg-(--fill)"
    >
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h2 className="text-[32px] font-bold">Explore with demo data</h2>
          <p className="text-(--mute)">
            Every account here uses fake data. No sign-up needed
          </p>
        </div>

        <div className="grid grid-cols-2 grid-rows-2 gap-3">
          {demoAccounts.map((demoAccount, idx) => (
            <Link
              key={demoAccount.label}
              href={demoAccount.href}
              className={`inline-flex items-center justify-cetner min-h-11 px-5 border-[1.5px] rounded-md font-semibold text-[15px] 
              ${idx === 0 ? "bg-(--accent) border-(--accent) text-white" : "bg-white border-(--ink)"}
            `}
            >
              {demoAccount.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
