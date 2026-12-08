interface ContentCardProp {
  title: string;
  description: string;
}

function ContentCard({ title, description }: ContentCardProp) {
  return (
    <div className="border-[1.5px] rounded-lg p-6 border-(--border-color)">
      <p className="text-xl font-bold">{title}</p>
      <p>{description}</p>
    </div>
  );
}

export default function Content() {
  const content = [
    {
      title: "Students",
      description:
        "See your grades, upcoming assignemnts, and teacher feedback.",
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

  return (
    <div id="who-is-it-for" className="px-(--landing-page-padding) py-18">
      <div>
        <p className="font-semibold text-(--mute) text-[12px]">WHO IT IS FOR</p>
        <p className="font-bold text-[32px]">A different view for everyone</p>
      </div>

      <div className="grid grid-cols-4 gap-x-2.5">
        {content.map((item) => (
          <ContentCard
            key={item.title}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}
