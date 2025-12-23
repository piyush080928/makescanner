import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { FaUser } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

function Dash({ user, qrList, handleLogout }) {
  const [activeTab, setActiveTab] = useState("account");
  const [userQrs, setUserQrs] = useState([]);
  const [openSidebar, setOpenSidebar] = useState(false); // MOBILE SIDEBAR CONTROL

  
  useEffect(() => {
    if (user && Array.isArray(qrList)) {
      const filtered = qrList
        .filter(q => q.owner?.toLowerCase() === user.email.toLowerCase())
        .slice()
        .reverse();
      setUserQrs(filtered);
    } else {
      setUserQrs([]);
    }
  }, [user, qrList]);

  return (
    <div className="flex">

      {/* MOBILE TOP BAR WITH HAMBURGER */}
      <div className="md:hidden w-full flex items-center justify-between p-4 bg-white shadow">
        <GiHamburgerMenu
          className="text-3xl cursor-pointer"
          onClick={() => setOpenSidebar(true)}
        />
        <img src={logo} alt="" className="h-7" />
      </div>

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen w-64 px-4 py-8 bg-white shadow-lg 
        transition-transform duration-300 z-50
        ${openSidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* CLOSE BUTTON FOR MOBILE */}
        <button
          onClick={() => setOpenSidebar(false)}
          className="md:hidden text-xl absolute top-4 right-4"
        >
          ✕
        </button>

        <a href="#" className="mx-auto">
          <img className="w-auto h-6 sm:h-7" src={logo} alt="" />
        </a>

        <div className="flex flex-col items-center mt-6 -mx-2">
          <FaUser className="text-[50px]" />
          <h4 className="mx-2 mt-2 font-medium text-gray-800">
            {user?.name || ""}
          </h4>
          <p className="mx-2 mt-1 text-sm font-medium text-gray-600">
            {user?.email || ""}
          </p>
        </div>

        <div className="flex flex-col justify-between flex-1 mt-6">
          <nav>
            <button
              onClick={() => {
                setActiveTab("yourqrs");
                setOpenSidebar(false);
              }}
              className={`flex items-center w-full px-4 py-2 text-left rounded-lg transition-all ${
                activeTab === "yourqrs"
                  ? "bg-gray-100 text-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="mx-4 font-medium">Your QR'S</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("account");
                setOpenSidebar(false);
              }}
              className={`flex items-center w-full px-4 py-2 mt-5 text-left rounded-lg transition-all ${
                activeTab === "account"
                  ? "bg-gray-100 text-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="mx-4 cursor-pointer font-medium">Account</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("services");
                setOpenSidebar(false);
              }}
              className={`flex items-center w-full px-4 py-2 mt-5 text-left rounded-lg transition-all ${
                activeTab === "services"
                  ? "bg-gray-100 text-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="mx-4 font-medium">Services</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 mt-5 text-left text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <span className="mx-4 cursor-pointer font-medium">LogOut</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* RIGHT SIDE CONTENT */}
      <div className="flex-1 p-8 mt-14 md:mt-0">
        {/* ACCOUNT PAGE */}
        {activeTab === "account" && (
          <div>
            <h1 className="text-2xl font-semibold">Welcome, {user?.name || ""}</h1>
            <p className="mt-2 text-gray-600">
              Create your QR codes from the "Create QR" page. They will appear below.
            </p>

            <div className="mt-8">
              <h2 className="text-xl font-semibold">Your QR's</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {userQrs.length === 0 ? (
                  <div className="text-gray-500">You haven't created any QR codes yet.</div>
                ) : (
                  userQrs.map(q => (
                    <div key={q.id} className="p-4 bg-white rounded shadow">
                      <img src={q.url} alt={q.label} className="w-40 h-40 object-contain mx-auto" />
                      <div className="mt-2 text-center">
                        <div className="font-semibold">{q.label}</div>
                        <div className="text-sm text-gray-500">{q.createdAt}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* YOUR QRS PAGE */}
        {activeTab === "yourqrs" && (
          <div>
            <h1 className="text-2xl font-semibold">Your QR's</h1>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {userQrs.length === 0 ? (
                <div className="text-gray-500">No QR codes found.</div>
              ) : (
                userQrs.map(q => (
                  <div key={q.id} className="p-4 bg-white rounded shadow">
                    <img src={q.url} alt={q.label} className="w-40 h-40 object-contain mx-auto" />
                    <div className="mt-2 text-center">
                      <div className="font-semibold">{q.label}</div>
                      <div className="text-sm text-gray-500">{q.createdAt}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SERVICES PAGE */}
        {activeTab === "services" && (
          <div>
            <h1 className="text-2xl font-semibold">Services</h1>
            <p className="mt-3 text-gray-600">
              We provide QR creation and management services.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dash;
