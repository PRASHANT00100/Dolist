import React from "react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white text-black px-6 py-6 border-gray-200 w-full">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        <div className="lg:w-[40%]">
          <div className="flex justify-start mb-4">
            <img src={logo} alt="logo" className="h-32 w-auto" />
          </div>
          <p className="text-sm  mb-4">
            Subscribe to our newsletter for the latest features and updates
            delivered to you.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <input
              type="email"
              placeholder="Your email here"
              className="w-full sm:w-auto flex-1 h-10 rounded border border-black px-3"
            />
            <button className="w-full sm:w-24 h-10 bg-red-500 text-white rounded hover:bg-red-600 transition-all">
              Join
            </button>
          </div>
          <p className="mt-3 text-sm ">
            By subscribing, you consent to our Privacy Policy and agree to
            receive updates.
          </p>
        </div>

        <div className="lg:w-[60%] grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col pl-4 sm:pl-0">
            <h5 className="font-semibold mb-3 md:ml-10 text-lg">
              Useful Links
            </h5>
            <ul className="space-y-2 text-gray-600">
              <li>Home Page</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Blog Posts</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div className="flex flex-col pl-4 sm:pl-0">
            <h5 className="font-semibold mb-3 md:ml-5 text-lg">Resources</h5>
            <ul className="space-y-2 text-gray-600">
              <li>Help Center</li>
              <li>User Guide</li>
              <li>User Forum</li>
              <li>Feedback</li>
              <li>Support</li>
            </ul>
          </div>

          <div className="flex flex-col pl-4 items-center sm:pl-0">
            <h5 className="font-semibold mb-3 text-lg md:ml-15">
              Connect With Us
            </h5>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-facebook text-red-600"></i>
                <span>Facebook</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-instagram text-red-600"></i>
                <span>Instagram</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-x-twitter text-red-600"></i>
                <span>X</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-linkedin text-red-600"></i>
                <span>LinkedIn</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-youtube text-red-600"></i>
                <span>YouTube</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-2 border-t border-gray-300 pt-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
        <p className=" mt-1">&copy; 2024 Osumare. All rights reserved.</p>
        <div className="flex gap-4  sm:mt-0">
          <a href="#" className="text-black ">
            Privacy Policy
          </a>
          <a href="#" className="text-black">
            Terms of Service
          </a>
          <a href="#" className="text-black ">
            Cookie Settings
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
