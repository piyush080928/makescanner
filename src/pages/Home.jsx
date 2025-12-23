import React from "react";
import WallPaper from "../components/WallPaper";
import QrCard from "../card/QrCard";
import Testimonials from "../card/Testimonials";
import Footer from "../Footer/Footer";

function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-slate-50 to-sky-300">
      
      {/* Wallpaper */}
      <div className="w-full">
        <WallPaper />
      </div>

      {/* CARD */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <QrCard />
      </div>

      {/* TESTIMONIALS */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <Testimonials />
      </div>

      {/* FOOTER */}
      <div className="w-full mt-10">
        <Footer />
      </div>

    </div>
  );
}

export default Home;
