import HeroBanner from "./components/HeroBanner/HeroBanner";
import NavBar from "./components/navBar/NavBar";
import H2 from "./components/H2.jsx/H2";
import Features from "./components/Features/Features";
import FutureGames from "./components/FutureGames/FutureGames";
import Questions from "./components/Questions/Questions";
import PartnerNetwork from "./components/PartnerNetwork/PartnerNetwork";
import Matrics from "./components/Matrics/Matrics";
import LastBanner from "./components/LastBanner/LastBanner";
import Footer from "./components/Footer/Footer";

function App() { 
  return (
    <div>
      <NavBar/>
      <HeroBanner/>
      <H2/>
      <Features/>
      <FutureGames/>
      <Questions/>
      <PartnerNetwork/>
      <Matrics/>
      <LastBanner/>
      <Footer/>
    </div>
  );
};

export default App;