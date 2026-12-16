import Heading from "../components/heading/Heading";
import SideBar from "../components/sidebar/Sidebar";

const StudentTabs = [
  { name: "Dashboard", href: "/student-view" },
  { name: "My classes", href: "/student-view/classes" },
  { name: "Assignments", href: "/student-view/assignments" },
  { name: "Grades", href: "/student-view/grades" },
  { name: "Schedule", href: "/student-view/schedule" },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <Heading />

      <div className="flex flex-col md:flex-row gap-5">
        <SideBar tabs={StudentTabs} />

        <main className="w-full">{children}</main>
      </div>
    </section>
  );
}
