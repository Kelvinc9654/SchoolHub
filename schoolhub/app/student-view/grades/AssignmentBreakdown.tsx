"use client";

import { useState } from "react";
import { ClassId } from "./gradesMockData";
import Table from "@/app/components/table/Table";
import { gradedWorkFor } from "./gradesMockData";

function GradedTableHeader({
  selectedClass,
  setSelectedClass,
}: {
  selectedClass: ClassId;
  setSelectedClass: (value: ClassId) => void;
}) {
  const classes: Record<string, ClassId> = {
    "Algebra 1": "algebra",
    "English Literature": "english",
    Biology: "biology",
    "World History": "history",
  };

  return (
    <div className="flex flex-wrap justify-between items-center gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-[20px] font-bold">Graded Work</h3>
        <p className="text-sm text-(--mute)">
          Choose a class from the list to see its scores and feedback
        </p>
      </div>

      <select
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value as ClassId)}
        className="h-11 border-[1.5] border-(#8d8d86) rounded-md px-3 text-[15px] text-(--ink)"
      >
        {Object.keys(classes).map((c) => (
          <option key={classes[c]} value={classes[c]}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}

function GradedTableBody({ selectedClass }: { selectedClass: ClassId }) {
  const header = ["Assignment", "Category", "Score", "Percent", "Feedback"];
  const assignmentData = gradedWorkFor(selectedClass);

  return (
    <div>
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-5 gap-x-3 items-center py-3 text-[12px] leading-[0.06em] uppercase text-(--mute) font-semibold">
        {header.map((h) => (
          <div key={h}>{h}</div>
        ))}
      </div>

      {assignmentData.map((data) => (
        <div
          key={data.id}
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-2 gap-x-3 items-center py-3 border-t border-(--border-color) text-[16px]"
        >
          <h3 className="font-bold">{data.title}</h3>
          <p className="text-sm text-(--mute)">{data.category}</p>
          <p>{data.scoreText}</p>
          <p>{data.percentageText}</p>
          <p className="text-sm">{data?.feedback ?? "No Feedback"}</p>
        </div>
      ))}
    </div>
  );
}

export default function AssignmentBreakdown({
  defaultSelectedClass,
}: {
  defaultSelectedClass: ClassId;
}) {
  const [selectedClass, setSelectedClass] =
    useState<ClassId>(defaultSelectedClass);

  return (
    <Table>
      <div className="flex flex-col gap-3.5">
        <GradedTableHeader
          selectedClass={selectedClass}
          setSelectedClass={setSelectedClass}
        />

        <GradedTableBody selectedClass={selectedClass} />
      </div>
    </Table>
  );
}
