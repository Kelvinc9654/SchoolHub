import Image from "next/image";
import LandingPage from "./landing-page/page";
import Login from "./login/page";
import DashBoard from "./components/dashboard/DashBoard";

export default function Home() {
  return (
    <div>
      <DashBoard />
    </div>
  );
}
