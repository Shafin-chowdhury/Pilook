"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import Logo from "./Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="py-4 md:py-6 border-b ">
      <div className="container mx-auto flex items-center justify-between gap-x-6 ">
        {/* Logo */}
        <div className="w-32 flex-shrink-0">
          <Logo />
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex flex-1 justify-center items-center gap-x-8 font-poppins font-medium">
          <li><a href="#" className="hover:text-blue-600">Home</a></li>
          <li><a href="#" className="hover:text-blue-600">Explore</a></li>
          <li><a href="#" className="hover:text-blue-600">Upload</a></li>
          <li><a href="#" className="hover:text-blue-600">Profile</a></li>
        </ul>

        {/* Desktop Search */}
        <div className="hidden md:block w-48">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 px-4 space-y-4">
          <ul className="flex flex-col gap-y-4 font-poppins font-medium">
            <li><a href="#" className="hover:text-blue-600">Home</a></li>
            <li><a href="#" className="hover:text-blue-600">Explore</a></li>
            <li><a href="#" className="hover:text-blue-600">Upload</a></li>
            <li><a href="#" className="hover:text-blue-600">Profile</a></li>
          </ul>
          <div>
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
