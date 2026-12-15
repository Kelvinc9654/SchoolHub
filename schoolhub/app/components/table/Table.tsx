export default function Table({
  children,
  flexGrowth = "flex-initial",
}: {
  children: React.ReactNode;
  flexGrowth?: string;
}) {
  return (
    <div
      className={`bg-white border-[1.5px] border-(--border-color) p-5 flex flex-col ${flexGrowth} rounded-lg`}
    >
      {children}
    </div>
  );
}
