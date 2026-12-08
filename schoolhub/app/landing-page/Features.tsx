import Demo from "./Demo";

interface FeatureProp {
  featureName: string;
  description: string;
}

function FeatureCard({ featureName, description }: FeatureProp) {
  return (
    <div className="border-[1.5px] rounded-lg border-(--border-color) p-6 bg-white flex flex-col gap-2.5">
      <p className="text-[18px] font-bold"> {featureName} </p>
      <p className="text-(--mute)"> {description} </p>
    </div>
  );
}

export default function Features() {
  const feature = [
    {
      featureName: "Gradebook",
      description:
        "Weighted categories and automatic averages for every class.",
    },
    {
      featureName: "Assignments and submissions",
      description:
        "Due dates, point values, student work, and written feedback.",
    },
    {
      featureName: "class rosters",
      description:
        "Student IDs, guardian contacts, and enrollment in one list.",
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
      description:
        "Daily or per-class attendance with automatic parent alerts.",
    },
  ];

  return (
    <div
      id="features"
      className="bg-(--primary-color) border border-(--border-color) px-(--landing-page-padding) py-16 gap-20 flex flex-col"
    >
      <div>
        <p className="font-semibold text-(--mute) text-[12px]">FEATURES</p>
        <p className="font-bold text-(--ink) text-[32px]">
          Everything a school day needs
        </p>

        <div className="grid grid-cols-3 grid-rows-2 gap-5">
          {feature.map((item) => (
            <FeatureCard
              key={item.featureName}
              featureName={item.featureName}
              description={item.description}
            />
          ))}
        </div>
      </div>

      <div>
        <Demo />
      </div>
    </div>
  );
}
