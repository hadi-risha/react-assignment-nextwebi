import Blog from "./components/Blog";
import Collab from "./components/Collab";
import Companis from "./components/Companis";
import Contact from "./components/Contact";
import DevelopmentTeam from "./components/DevelopmentTeam";
import Faq from "./components/Faq";
import Feedback from "./components/Feedback";
import Home from "./components/Home";
import OffshoreIntroSection from "./components/OffshoreIntroSection";
import RealEstateClient from "./components/RealEstateClient";
import Services from "./components/Services";
import Technologies from "./components/Technologies";

function App() {

  return (
    <div className="px-12 min-h-screen min-w-full bg-black">
      <Home />
      <OffshoreIntroSection />
      <Services />
      <Collab />
      <RealEstateClient />
      <Companis />
      <DevelopmentTeam />
      <Faq />
      <Feedback />
      <Technologies />
      <Blog />
      <Contact />
    </div>
  );
}

export default App;
