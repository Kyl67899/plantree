import Image from "next/image";
import NavBar from "./components/Navbar";
import Home from "./components/Home";

export default function Page() {
  return (
    <div className="w-full h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow w-full h-full">
        <Home />
      </main>
    </div>
  );
}
