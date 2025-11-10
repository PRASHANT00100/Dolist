import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50 h-20">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center h-full">
          <img src={logo} alt="logo" className="h-44 w-auto object-contain" />
        </div>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">About Us</li>
            <li className="hover:text-blue-600 cursor-pointer">Features</li>
            <li className="hover:text-blue-600 cursor-pointer">More Options</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>

          <div className="flex items-center gap-4">
            <button className="px-4  py-2 border-2 border-red-500 text-red-500 rounded hover:bg-red-50 transition-all">
              Log In
            </button>
            <button className="px-4 py-2 border-2 border-red-500 bg-red-500 text-white rounded hover:bg-red-600 transition-all">
              Sign Up
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col items-center py-4 space-y-4 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">About Us</li>
            <li className="hover:text-blue-600 cursor-pointer">Features</li>
            <li className="hover:text-blue-600 cursor-pointer">More Options</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
            <div className="flex gap-4 pt-2">
              <button className="px-4 py-2 border border-red-500 rounded-lg text-red-500 hover:bg-red-50">
                Log In
              </button>
              <button className="px-4 py-2 border-2 border-red-500 bg-red-500 text-white rounded-lg hover:bg-red-600">
                Sign Up
              </button>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
