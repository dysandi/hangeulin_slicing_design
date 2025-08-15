import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Join } from "./components/Join";
import { Navbar } from "./components/Navbar";
import { OurMember } from "./components/OurMember";
import { OurPacket } from "./components/OurPacket";
import { OurService } from "./components/OurService";

function App() {
  return (
    <>
      <div className="px-[70px]">
        <Navbar />
        <Hero />
        <OurService />
        <OurPacket />
        <OurMember />
        <Join />
      </div>
      <Footer />
    </>
  );
}

export default App;
