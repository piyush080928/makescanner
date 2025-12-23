import React from "react";
import Cards from "../Qr/Cards";
import Footer from "../Footer/Footer";

function Qr() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-slate-50 to-sky-300">
      
      {/* CARDS */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <Cards />
      </div>

      {/* FOOTER */}
      <div className="w-full mt-10">
        <Footer />
      </div>

    </div>
  );
}

export default Qr;
