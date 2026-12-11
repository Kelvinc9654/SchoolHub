import Image from "next/image";
import LandingPage from "./landing-page/page";
import Login from "./login/page";

export default function Home() {
  return (
    <div>
      {/* <Login /> */}
      <LandingPage />
    </div>
  );
}
