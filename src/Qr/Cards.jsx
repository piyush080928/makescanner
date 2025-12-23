import React from "react";
import scanners from '../Data/data'
import { Link } from "react-router-dom";

function Cards() {
  const data = scanners.filter(item => item.category === "QR");

  return (
    <div className="w-full">

      <h1 className="
        text-sky-400 text-shadow-md cursor-pointer transition-all duration-300 ease-in-out 
        hover:text-sky-300 hover:text-shadow-lg text-shadow-black/50 text-center underline 
        font-bold
        text-4xl sm:text-5xl md:text-6xl
        mt-4
      ">
        QR'S
      </h1>

      <div className="flex flex-wrap justify-center gap-6 p-4">
        {data.map((scan) => (
          <div
            key={scan.name}
            className="
              w-full sm:w-[260px] md:w-[280px] lg:w-[300px]
              overflow-hidden bg-white rounded-lg shadow-md shadow-black/70 cursor-pointer 
              transition-all duration-300 ease-in-out hover:shadow-lg dark:bg-gray-800
            "
          >
            <img
              className="
                object-cover cursor-pointer transition ease-in hover:scale-105 duration-300 
                sm:h-72 w-full h-[200px]
              "
              src={scan.img}
              alt={scan.name}
            />

            <div className="flex items-center justify-center px-4 py-2 bg-white">
              <Link
                to="https://qrcodescan.in/#google_vignette"
                className="
                  px-4 py-2 text-xs font-semibold cursor-pointer text-black uppercase 
                  transition-colors duration-300 transform ease-in-out shadow-md shadow-black/50 
                  hover:shadow-lg bg-sky-400 rounded hover:bg-sky-300 hover:font-bold hover:underline 
                  focus:outline-none
                "
              >
                {`SCAN ${scan.name}`}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <h1 className="bg-sky-200 text-white h-[20px] mt-4">.</h1>
    </div>
  );
}

export default Cards;
