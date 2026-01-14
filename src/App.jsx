import React from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import LatestNews from "./components/LatestNews.jsx";
import TravelWithUs from "./components/TravelWithUs.jsx";
import Services from "./components/Services.jsx";
import FunSection from "./components/FunSection.jsx";
import AboutSplit from "./components/AboutSplit.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <LatestNews />
      <TravelWithUs />
      <Services />
      <FunSection />
      <AboutSplit />
      <Newsletter />
      <Footer />
    </>
  );
}
