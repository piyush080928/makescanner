import React from "react";
import wall4 from "../assets/wall 4.png";
import wall2 from "../assets/wall 2.jpg";

function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-slate-50 to-sky-300 pt-20 pb-16 px-5 lg:px-20">

      {/* ---------- SECTION 1 ---------- */}
      <div className="flex flex-col lg:flex-row items-center gap-10 mb-20">
        
        {/* Left Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={wall4}
            alt="QR Code About"
            className="w-10/12 max-w-[450px] rounded-full shadow-xl shadow-black/50"
          />
        </div>

        {/* Right Text */}
        <div className="w-full lg:w-1/2 text-black drop-shadow-md text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Our QR Platform</h2>

          <p className="mb-4 text-lg leading-relaxed">
            Our QR platform is built to make sharing information faster, easier, 
            and more secure. Whether you're a business owner, student, creator, 
            or developer — we help you generate powerful custom QR codes within seconds.
          </p>

          <p className="text-lg leading-relaxed">
            Create codes for URLs, WiFi, contacts, social media, product pages, 
            payments, text, and much more — all with a simple and smooth workflow.
          </p>
        </div>
      </div>

      {/* ---------- SECTION 2 ---------- */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
        
        {/* Left Text */}
        <div className="w-full lg:w-1/2 text-black drop-shadow-md text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Our QR Services?</h2>

          <p className="mb-4 text-lg leading-relaxed">
            We focus on quality and simplicity. You get clean, high-resolution 
            QR codes, unlimited scans, and full customization options —  
            without any complicated setup.
          </p>

          <p className="text-lg leading-relaxed">
            Our goal is to provide a lightweight, modern, and intuitive platform 
            where you can create, use, and share QR codes effortlessly —  
            whether for business, events, customers, or personal use.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={wall2}
            alt="QR Code About"
            className="w-10/12 max-w-[450px] rounded-full shadow-xl shadow-black/50"
          />
        </div>

      </div>

    </div>
  );
}

export default AboutUs;
