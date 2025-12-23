import React from "react";
import data from "../Data/data";
import { Link } from "react-router-dom";

function QrCard() {
  const qr = data.filter((item) => item.show === "half");

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="w-full text-center mt-6">
        <Link
          to="/qr"
          className="
            text-sky-500 
            underline 
            cursor-pointer 
            text-[40px] 
            sm:text-[50px] 
            lg:text-[60px] 
            font-bold 
            transition-all 
            duration-300 
            hover:text-sky-400
          "
        >
          QR'S
        </Link>
      </div>

      {/* QR CARDS GRID */}
      <div
        className="
          flex 
          flex-wrap 
          justify-center 
          gap-6 
          p-4
        "
      >
        {qr.map((data) => (
          <div
            key={data.id}
            className="
              w-[90%] 
              sm:w-[300px] 
              bg-white 
              rounded-lg 
              shadow-lg 
              shadow-black/50 
              overflow-hidden 
              transition 
              duration-300 
              hover:shadow-2xl 
              cursor-pointer
            "
          >
            {/* QR Image */}
            <img
              src={data.img}
              alt={data.name}
              className="
                w-full 
                h-[180px] 
                sm:h-[220px] 
                object-contain 
                bg-gray-100 
                p-3
              "
            />

            {/* Button */}
            <div className="flex justify-center py-3 bg-white">
              <a
                href="https://qrcodescan.in/#google_vignette"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-4 
                  py-2 
                  text-xs 
                  font-semibold 
                  uppercase 
                  bg-sky-400 
                  rounded 
                  shadow-md 
                  shadow-black/40 
                  text-black 
                  transition 
                  duration-300 
                  hover:bg-sky-300 
                  hover:shadow-lg 
                  hover:underline
                "
              >
                {`SCAN ${data.name}`}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="bg-sky-200 text-white h-[2vh] mt-4">.</div>
    </div>
  );
}

export default QrCard;
