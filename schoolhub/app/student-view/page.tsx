import Link from "next/link";
import Table from "../components/table/Table";
import TableHeader from "../components/table/TableHeader";
import TableBody from "../components/table/TableBody";

import {
  AssignmentProp,
  AssignmentsMockData,
  GradeProp,
  GradesMockData,
  FeedbackProp,
  FeedbackMockData,
} from "./TemporaryData/DashboardData";

const summaryMockData = [
  { heading: "OVERALL AVERAGE", mainInfo: "87%", subInfo: "B" },
  { heading: "DUE THIS WEEK", mainInfo: "3", subInfo: "" },
  { heading: "MISSING WORK", mainInfo: "1", subInfo: "" },
  { heading: "ATTENDANCE", mainInfo: "96%", subInfo: "" },
];

interface summaryProp {
  heading: string;
  mainInfo: string;
  subInfo: string;
}

function Summary({ summaryData }: { summaryData: summaryProp[] }) {
  return (
    <div className="flex flex-wrap gap-4">
      {summaryData.map((data, idx) => (
        <div
          key={idx}
          className="border-[1.5] border-(--border-color) rounded-lg p-5 flex flex-col gap-1.5 flex-[1_1_200px] bg-white"
        >
          <p className="text-[12px] text-(--mute) font-semibold">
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

function AssignmentsTab({
  AssignmentsData,
}: {
  AssignmentsData: AssignmentProp[];
}) {
  return (
    <Table flexGrowth="flex-[1.6_1_420px]">
      <TableHeader>
        <h3 className="m-0 font-bold text-xl">Assignments</h3>
        <Link
          href="/student-view/grades"
          className="font-semibold text-(--accent) text-sm underline cursor-pointer"
        >
          View all
        </Link>
      </TableHeader>

      <TableBody>
        {AssignmentsData.map((data) => (
          <div
            key={data.assignment}
            className="grid grid-cols-3 lg:grid-cols-4 gap-x-3 items-center border-t border-(--border-color) py-3"
          >
            <div className="w-50 text-[15px] font-bold">{data.assignment}</div>
            <div className="w-50 text-(--mute) text-sm">{data.subject}</div>
            <div className="w-50 text-sm">{data.dueDate}</div>
            <div className="inline-block border border-(--mute) rounded-full py-0.5 px-2.5 text-[12px] text-(--mute) w-fit">
              {data.status}
            </div>
          </div>
        ))}
      </TableBody>
    </Table>
  );
}

function CurrentGradesTab({ GradeData }: { GradeData: GradeProp[] }) {
  return (
    <Table flexGrowth="flex-[1_1_280px] w-full">
      <TableHeader>
        <h3 className="m-0 font-bold text-xl">Current Grades</h3>
        <Link
          href="/student-view/grades"
          className="font-semibold text-(--accent) text-sm underline cursor-pointer"
        >
          Details
        </Link>
      </TableHeader>
      <TableBody>
        {GradeData.map((data, idx) => (
          <div key={idx} className="border-t border-(--border-color) py-3">
            <div className="flex justify-between text-[15px]">
              <p>{data.subject}</p>
              <p className="font-bold">
                {data.grade}% · {data.gradeLetter}
              </p>
            </div>

            <div className="w-full h-2.5 bg-(--fill) rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-black"
                style={{ width: `${data.grade}%` }}
              />
            </div>
          </div>
        ))}
      </TableBody>
    </Table>
  );
}

function FeedbackTab({ FeedbackData }: { FeedbackData: FeedbackProp[] }) {
  return (
    <Table>
      <TableHeader>
        <h3 className="m-0 font-bold text-xl">Feedback</h3>
      </TableHeader>
      <TableBody>
        {FeedbackData.map((data, idx) => (
          <div key={idx} className="border-t border-(--border-color) py-3">
            <p className="text-sm text-(--mute)">
              {data.subject} - {data.assignment} · {data.grade}
            </p>
            <p>{data.feedback}</p>
          </div>
        ))}
      </TableBody>
    </Table>
  );
}

export default function DashBoard() {
  return (
    <section className="flex flex-col gap-6 pt-7 px-8 pb-12">
      <div>
        <h2 className="text-3xl leading-[1.2] font-bold">
          Welcome back, Student Name
        </h2>
        <p className="text-(--mute)">
          Fall 2026 · Grade 9 · Student ID LIN-1001
        </p>
      </div>

      <Summary summaryData={summaryMockData} />

      <div className="flex flex-col lg:flex-row items-start gap-5">
        <AssignmentsTab AssignmentsData={AssignmentsMockData} />
        <CurrentGradesTab GradeData={GradesMockData} />
      </div>

      <FeedbackTab FeedbackData={FeedbackMockData} />
    </section>
  );
}
