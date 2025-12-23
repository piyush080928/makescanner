import React from "react";
import AboutUs from '../About/AboutUs'
import Features from "../About/Features";
import Footer from '../Footer/Footer'

function About() {
  return (
    <div className="w-full  min-h-screen bg-gradient-to-r from-slate-50 to-sky-300">

      {/* About Us */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6">
        <AboutUs />
      </div>

      {/* Features */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 mt-8">
        <Features />
      </div>

      {/* Footer */}
      <div className="w-full ">
        <Footer />
      </div>

    </div>
  );
}

export default About;
