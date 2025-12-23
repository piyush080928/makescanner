import React from "react";
import Dash from "../dashboard/Dash";

function Dashboard() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-slate-50 to-sky-300">
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4">
        <Dash />
      </div>

    </div>
  );
}

export default Dashboard;
