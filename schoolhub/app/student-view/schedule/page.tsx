"use client";

import { useEffect, useState } from "react";
import { timeTableData } from "../TemporaryData/TimeTableData";
import { getWeeklyDate } from "./GetWeeklyDate";

const weekDays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

function WeeklyCard({
  children,
  showBorder,
  showBoldBorder,
}: {
  children: React.ReactNode;
  showBorder: boolean;
  showBoldBorder: boolean;
}) {
  return (
    <div
      className={`
        h-full p-2.5 flex flex-col gap-0.5 
        ${showBorder ? "border-[1.5px] border-(--border-color) rounded-md cursor-pointer hover:bg-(--fill)" : ""}
        ${showBoldBorder ? "border-black border-[2.5px]" : ""}
      `}
    >
      {children}
    </div>
  );
}

function WeeklyTable() {
  const [tableHeader, setTableHeader] = useState<string[][]>([]);
  const [days, setDays] = useState<string[]>([]);

  useEffect(() => {
    const headers = getWeeklyDate();
    setTableHeader(headers);

    function getSortedDays() {
      const today = new Date().getDay();

      const currentDay = today === 0 ? 6 : today - 1;
      return [...weekDays.slice(currentDay), ...weekDays.slice(0, currentDay)];
    }

    setDays(getSortedDays());
  }, []);

  return (
    <table className="h-full table-fixed border-separate border-spacing-2">
      <thead>
        <tr className="text-left align-top text-sm">
          <th>
            <WeeklyCard showBorder={false} showBoldBorder={false}>
              <p>Period</p>
            </WeeklyCard>
          </th>
          {tableHeader.map((header, idx) => (
            <th key={idx}>
              <WeeklyCard showBorder={false} showBoldBorder={false}>
                <p>{header[0]}</p>
                <p className="font-normal">{header[1]}</p>
              </WeeklyCard>
            </th>
          ))}
        </tr>
      </thead>

      <tbody className="text-sm">
        {timeTableData.map((item) => (
          <tr key={item.period}>
            <td>
              <WeeklyCard showBorder={false} showBoldBorder={false}>
                <p>Period {item.period}</p>
                <p>
                  {item.startTime} - {item.endTime}
                </p>
              </WeeklyCard>
            </td>

            {days.map((day) => {
              const classInfo = item[day];
              const isCurrentday = day === days[0];
              console.log(day, classInfo);

              return (
                <td key={day}>
                  <WeeklyCard showBorder={true} showBoldBorder={isCurrentday}>
                    {classInfo ? (
                      <>
                        <p>{classInfo.subject}</p>
                        <p>{classInfo.room}</p>
                        <p>{classInfo.teacher}</p>
                      </>
                    ) : (
                      <p>No Class</p>
                    )}
                  </WeeklyCard>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ScheduleView() {
  return (
    <section className="flex flex-col gap-6 pt-7 px-8 pb-12">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-bold text-[30px] leading-[1.2]">Schedule</h2>
        <p className="text-(--mute)">Fall 2026 · Week of Nov 30</p>
      </div>

      <div className="bg-white border-[1.5px] border-(--border-color) rounded-lg p-5 flex flex-col gap-3 overflow-x-auto">
        <h3 className="text-xl font-bold text-(--ink)">Weekly timetable</h3>
        <WeeklyTable />
      </div>
    </section>
  );
}
