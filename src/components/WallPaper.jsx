import React from "react";
import wall from "../assets/wall 1.png";

function WallPaper() {
  return (
    <div className="w-full flex justify-center items-center">
      <img
        src={wall}
        alt="wall"
        className="
          w-full 
          max-w-[1400px] 
          h-auto 
          object-contain 
          rounded-xl 
          shadow-lg shadow-black/40
        "
      />
    </div>
  );
}

export default WallPaper;
