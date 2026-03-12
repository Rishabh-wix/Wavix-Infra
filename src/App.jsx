import "./index.css";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import Businesses from "./components/Businesses";
import NewsSection from "./components/NewsSection";
import Sustainability from "./components/Sustainability";
import CareerBanner from "./components/CareerBanner";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-slate-950 text-white font-sans">
      {/* <TopBar /> */}
      <Navbar />
      {/* <Hero />
      <StatsBar />
      <Businesses />
      <NewsSection />
      <Sustainability />
      <CareerBanner /> */}
      {/* <Footer /> */}
    </div>
  );
}

export default App;