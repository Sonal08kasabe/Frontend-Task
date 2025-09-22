import React from "react";
import Navbar from "./component/Navbar";
import HeroSection from "./component/Hero";
import Footer from "./component/Footer";

export default function App(){
  return (
    <>
      <Navbar title="Frontend_Role" />
      <HeroSection/>
      <Footer/>
      {/* rest of page */}
    </>
  );
}
