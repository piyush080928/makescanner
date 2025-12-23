import React from "react";
import wall3 from "../assets/wall 3.jpg";

function Features() {
  return (
    <section className="w-full bg-gradient-to-r from-slate-50 to-sky-300 py-16">
      <div className="container mx-auto px-6">

        {/* HEADING */}
        <h1 className="text-3xl font-bold text-gray-800 uppercase dark:text-white">
          Explore Our <br /> Awesome Features
        </h1>

        <div className="mt-2">
          <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-3 h-1 ml-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-1 h-1 ml-1 bg-blue-500 rounded-full"></span>
        </div>

        {/* MAIN WRAPPER */}
        <div className="mt-12 flex flex-col lg:flex-row items-center gap-16">

          {/* LEFT FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full lg:w-1/2">

            {/* Feature 1 */}
            <div className="space-y-3">
              <span className="inline-block p-3 text-blue-500 bg-blue-100 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </span>
              <h1 className="text-xl font-semibold text-gray-700">Instant QR Generation</h1>
              <p className="text-gray-600">
                Create high-quality QR codes in seconds. Just enter your link or text — your QR is ready instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-3">
              <span className="inline-block p-3 text-blue-500 bg-blue-100 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  <path d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                </svg>
              </span>
              <h1 className="text-xl font-semibold text-gray-700">Multiple QR Types</h1>
              <p className="text-gray-600">
                Generate QR codes for links, emails, payments, social media, events, and more — all in one place.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="space-y-3">
              <span className="inline-block p-3 text-blue-500 bg-blue-100 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
              </span>
              <h1 className="text-xl font-semibold text-gray-700">Full Customization</h1>
              <p className="text-gray-600">
                Customize your QR style — colors, shapes, background, logo embedding, and much more.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="space-y-3">
              <span className="inline-block p-3 text-blue-500 bg-blue-100 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </span>
              <h1 className="text-xl font-semibold text-gray-700">High-Resolution Output</h1>
              <p className="text-gray-600">
                Download crisp, high-quality QR codes ideal for printing and branding.
              </p>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={wall3}
              alt="QR Features"
              className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full object-cover shadow-xl shadow-black/50"
            />
          </div>

        </div>
      </div>

      {/* Divider */}
      <h1 className="bg-sky-200 text-white h-[2vh] mt-[15px]">.</h1>
    </section>
  );
}

export default Features;
