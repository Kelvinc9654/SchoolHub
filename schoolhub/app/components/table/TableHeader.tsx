import { ReactNode, Children } from "react";

export default function TableHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const childCount = Children.count(children);

  return (
    <div
      className={`flex ${childCount == 1 ? "justify-start" : "justify-between"}`}
    >
      {children}
    </div>
  );
}
