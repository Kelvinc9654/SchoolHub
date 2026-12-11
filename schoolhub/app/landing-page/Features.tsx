import Demo from "./Demo";

const feature = [
  {
    featureName: "Gradebook",
    description: "Weighted categories and automatic averages for every class.",
  },
  {
    featureName: "Assignments and submissions",
    description: "Due dates, point values, student work, and written feedback.",
  },
  {
    featureName: "class rosters",
    description: "Student IDs, guardian contacts, and enrollment in one list.",
  },
  {
    featureName: "Parent portal",
    description: "Read-only access to grades and classes, per child.",
  },
  {
    featureName: "Annoucements",
    description: "Post updates to a class and notify students and parents,",
  },
  {
    featureName: "Attendance",
    description: "Daily or per-class attendance with automatic parent alerts.",
  },
];

function FeatureCard({
  featureName,
  description,
}: {
  featureName: string;
  description: string;
}) {
  return (
    <div className="border-[1.5px] rounded-lg border-(--border-color) p-6 bg-white flex flex-col gap-2.5">
      <p className="text-[18px] font-bold"> {featureName} </p>
      <p className="text-(--mute)"> {description} </p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="border border-(--border-color) ">
      <div className="w-full max-w-6xl m-auto px-4 sm:px-6 flex flex-col gap-8 py-16">
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-(--mute) text-[12px]">FEATURES</p>
          <h2 className="font-bold text-(--ink) text-[32px]">
            Everything a school day needs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 lg:grid-cols-3 lg:grid-rows-2 gap-5">
          {feature.map((item) => (
            <FeatureCard
              key={item.featureName}
              featureName={item.featureName}
              description={item.description}
            />
          ))}
        </div>

        <Demo />
      </div>
    </section>
  );
}
