export default function DashBoard({ tabs }: { tabs: string[] }) {
  return (
    <aside className="py-5 px-4">
      <nav className="flex flex-col gap-4">
        {dummy.map((tab) => (
          <div
            key={tab}
            className="min-h-11 rounded-md flex items-center font-semibold py-0 px-3"
          >
            {tab}
          </div>
        ))}
      </nav>
    </aside>
  );
}
