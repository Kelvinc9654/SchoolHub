import LandingPage from "./landing-page/page";
import Login from "./login/page";

import { redirect } from "next/navigation";

export default function Home() {
  return <div>{redirect("/student-view")}</div>;
}
