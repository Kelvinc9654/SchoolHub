export function getWeeklyDate() {
  const today = new Date();

  const d = new Date(today);
  const day = today.getDay();
  const diff = day === 0 ? -6 : 1 - day;

  d.setDate(today.getDate() + diff);

  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(d);
    date.setDate(today.getDate() + i);

    return date
      .toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      })
      .split(",");
  });

  return weekDates;
}
