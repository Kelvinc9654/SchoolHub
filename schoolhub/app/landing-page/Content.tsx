const content = [
  {
    title: "Students",
    description: "See your grades, upcoming assignments, and teacher feedback.",
  },
  {
    title: "Parents",
    description:
      "Follow each child's grades and classes. Switch between children in one click.",
  },
  {
    title: "Teachers",
    description:
      "Manage rosters, post assignments, and enter grades for your classes.",
  },
  {
    title: "Administrators",
    description:
      "Create classes, enroll students, and link parents to their children.",
  },
];

function ContentCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border-[1.5px] rounded-lg p-6 border-(--border-color) flex flex-col gap-3">
      <p className="text-xl font-bold">{title}</p>
      <p>{description}</p>
    </div>
  );
}

export default function Content() {
  return (
    <section id="who-is-it-for" className="bg-white py-18">
      <div className="flex flex-col gap-8 w-full max-w-6xl m-auto px-4 sm:px-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-(--mute) text-[12px]">
            WHO IT IS FOR
          </h2>
          <p className="font-bold text-[32px]">A different view for everyone</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-2.5 gap-2.5">
          {content.map((item) => (
            <ContentCard
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
