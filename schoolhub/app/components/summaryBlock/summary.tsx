export interface summaryProp {
  heading: string;
  mainInfo: string;
  subInfo: string;
}

export default function Summary({
  summaryData,
}: {
  summaryData: summaryProp[];
}) {
  return (
    <div className="flex flex-wrap gap-4">
      {summaryData.map((data, idx) => (
        <div
          key={idx}
          className="border-[1.5] border-(--border-color) rounded-lg p-5 flex flex-col gap-1.5 flex-[1_1_200px] bg-white"
        >
          <p className="text-[12px] text-(--mute) font-semibold uppercase">
            {data.heading}
          </p>

          <p className="text-[32px] font-bold">
            {data.mainInfo}{" "}
            {data.subInfo != "" && (
              <span className="text-[20px] text-(--mute)">{data.subInfo}</span>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
