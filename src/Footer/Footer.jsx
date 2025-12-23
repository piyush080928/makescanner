import React from "react";
import wall from '../assets/wall 3.jpg';
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full ">
      <div className="lg:grid lg:grid-cols-5">
        
        {/* LEFT IMAGE */}
        <div className="relative block h-40 sm:h-52 md:h-64 lg:col-span-2 lg:h-full">
          <img
            src={wall}
            alt=""
            className="absolute inset-0 h-full w-full object-cover shadow-lg shadow-black/60"
          />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="px-4 py-10 sm:px-6 md:px-8 lg:col-span-3">

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">

            {/* CONTACT INFO */}
            <div>
              <p>
                <span className="text-xs tracking-wide text-gray-500 uppercase">
                  Call us
                </span>

                <a
                  href="#"
                  className="block text-2xl sm:text-3xl font-medium text-gray-900 hover:opacity-75 mt-1"
                >
                  0123456789
                </a>
              </p>

              <ul className="mt-6 space-y-1 text-sm text-gray-700">
                <li>Mon–Fri: 10am - 5pm</li>
                <li>Weekend: 10am - 3pm</li>
              </ul>

              {/* SOCIAL ICONS */}
              <ul className="mt-6 flex gap-6">
                <li>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-700 hover:opacity-75"
                  >
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991..."
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-700 hover:opacity-75"
                  >
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        d="M12.315 2c2.43 0 2.784.013 3.808..."
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://x.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-700 hover:opacity-75"
                  >
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253..."></path>
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-700 hover:opacity-75"
                  >
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484..."
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            {/* SERVICES + LINKS */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">

              <div>
                <p className="font-medium text-gray-900">Services</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li><Link to="/qr" className="hover:underline">QR's</Link></li>
                  <li><Link to="/dashboard" className="hover:underline">Account</Link></li>
                  <li><Link to="/create" className="hover:underline">Create QR</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-gray-900">Create QR</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li><Link to="/about" className="hover:underline">About</Link></li>
                  <li><Link to="/about" className="hover:underline">Features</Link></li>
                  <li><Link to="/contact" className="hover:underline">Contact</Link></li>
                </ul>
              </div>
            </div>

          </div>

          {/* BOTTOM STRIP */}
          <div className="mt-10 border-t border-gray-200 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              <ul className="flex flex-wrap gap-4 text-xs text-gray-500">
                <li><a className="hover:opacity-75" href="#">Terms & Conditions</a></li>
                <li><a className="hover:opacity-75" href="#">Privacy Policy</a></li>
                <li><a className="hover:opacity-75" href="#">Cookies</a></li>
              </ul>

              <p className="text-xs text-gray-500">
                © 2025. PIYUSH. All rights reserved.
              </p>

            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
