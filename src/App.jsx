import React, { useState } from "react";
import Navbar from "./components/navbar";
import HeroSection from "./components/HeroSection";
import LocationModal from "./components/locationModel";
import Navbar1 from "./components/Navbar1";
import Banner from "./components/Banner";
import Card from "./components/CardsSection";

function App() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <Navbar onLocationClick={() => setOpenModal(true)} />
      <HeroSection />
      <LocationModal isOpen={openModal} onClose={() => setOpenModal(false)} />
        <Navbar1 />
        <Banner />
        <Card />
    </>
  );
}

export default App;
