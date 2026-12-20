import Summary from "@/app/components/summaryBlock/summary";
import { summaryProp } from "@/app/components/summaryBlock/summary";
import Table from "@/app/components/table/Table";
import { CATEGORY_WEIGHTS, OVERALL, BY_CLASS } from "./gradesMockData";
import AssignmentBreakdown from "./AssignmentBreakdown";

const overviewData: summaryProp[] = [
  {
    heading: "Overall Average",
    mainInfo: `${OVERALL.percentage}%`,
    subInfo: OVERALL.letter,
  },
  {
    heading: "Highest Class",
    mainInfo: OVERALL.highest.course,
    subInfo: `(${OVERALL.highest.percentage}%)`,
  },
  {
    heading: "Lowest class",
    mainInfo: OVERALL.lowest.course,
    subInfo: `(${OVERALL.lowest.percentage}%)`,
  },
];

function ClassBreakdown() {
  const tableHeaders = [
    "Class",
    `Homework (${CATEGORY_WEIGHTS["Homework"]}%)`,
    `Quizzes (${CATEGORY_WEIGHTS["Quizzes"]}%)`,
    `Tests (${CATEGORY_WEIGHTS["Tests"]}%)`,
    "Overall",
  ];

  return (
    <Table>
      <h3 className="text-[20px] font-bold mx-0 mb-3">By class</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-5 gap-x-3 items-center py-3 text-[12px] text-(--mute) font-semibold leading-[.06em] uppercase">
        {tableHeaders.map((header) => (
          <div key={header}>{header}</div>
        ))}
      </div>

      {BY_CLASS.map((cls) => (
        <div
          key={cls.classId}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-2 gap-x-3 items-center py-3 border-t text-[16px]"
        >
          <h3 className="font-bold">{cls.course}</h3>
          <p>{cls.hw}%</p>
          <p>{cls.qz}%</p>
          <p>{cls.ts}%</p>
          <p>
            <span className="font-bold">{cls.percentage}%</span> {cls.letter}
          </p>
        </div>
      ))}
    </Table>
  );
}

export default function () {
  return (
    <section className="flex flex-col gap-6 pt-7 px-8 pb-12">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-3xl font-bold leading-[1.2]">Grades</h2>
        <p className="text-(--mute)">Fall 2026 · Grade 9 · Student ID</p>
      </div>

      <Summary summaryData={overviewData} />
      <ClassBreakdown />
      <AssignmentBreakdown defaultSelectedClass="algebra" />
    </section>
  );
}
