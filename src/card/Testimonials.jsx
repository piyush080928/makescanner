import React from "react";
import data from "../Data/data";

function Testimonials() {
  const client = data.filter((item) => item.category === "TESTIMONIALS");

  return (
    <div className="w-full">
      {/* Heading */}
      <h1 className="text-sky-400 text-shadow-md cursor-pointer transition-all duration-300 ease-in-out hover:text-sky-300 hover:text-shadow-lg text-shadow-black/50 text-center underline text-[35px] sm:text-[50px] lg:text-[60px] font-bold mb-6">
        WHAT OUR CLIENTS SAY ?
      </h1>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-6 p-4">
        {client.map((testi, index) => (
          <div
            key={index}
            className="
              w-[90%]
              sm:w-[400px]
              md:w-[450px]
              lg:w-[500px]
              bg-gray-100 
              shadow-md 
              shadow-black/60 
              hover:shadow-lg 
              rounded-lg 
              p-6 
              md:p-8 
              transition-all 
              duration-300
            "
          >
            {/* Description */}
            <p className="leading-loose text-black hover:text-gray-500 transition-all duration-300">
              {testi.description}
            </p>

            {/* Client Details */}
            <div className="flex items-center mt-6">
              <img
                className="object-cover rounded-full w-14 h-14"
                src={testi.img}
                alt=""
              />

              <div className="ml-4">
                <h1 className="font-semibold text-sky-500">{testi.name}</h1>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="bg-sky-200 text-white h-[2vh] mt-4">.</div>
    </div>
  );
}

export default Testimonials;
