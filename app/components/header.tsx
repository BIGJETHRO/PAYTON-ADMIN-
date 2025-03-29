"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center py-6">
          <Image src={"/Payton Logo.svg"} alt="Logo" height={50} width={50} />

          {/* Mobile menu button */}
          <button
            className="block md:hidden text-gray-600 focus:outline-none"
            onClick={toggleMobileMenu}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  mobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-10">
            <li>
              <Link
                href="#features"
                className="text-gray-500 hover:text-[#B48EF7] transition-colors"
              >
                Features
              </Link>
            </li>
            <li>
              <Link
                href="#how-it-works"
                className="text-gray-500 hover:text-[#B48EF7] transition-colors"
              >
                How It Works
              </Link>
            </li>
            <li>
              <Link
                href="#testimonials"
                className="text-gray-500 hover:text-[#B48EF7] transition-colors"
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link
                href="#download"
                className="text-gray-500 hover:text-[#B48EF7] transition-colors"
              >
                Download
              </Link>
            </li>
            <li>
              <button className="bg-white text-[#B48EF7] border border-[#B48EF7] px-6 py-2 rounded-full font-medium hover:bg-[#B48EF7] hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-md">
                Get Started
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden bg-white ${mobileMenuOpen ? "block" : "hidden"}`}
      >
        <div className="px-6 py-6 space-y-5 border-t">
          <Link
            href="#features"
            className="block text-gray-500 hover:text-[#B48EF7]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="block text-gray-500 hover:text-[#B48EF7]"
            onClick={() => setMobileMenuOpen(false)}
          >
            How It Works
          </Link>
          <Link
            href="#testimonials"
            className="block text-gray-500 hover:text-[#B48EF7]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Reviews
          </Link>
          <Link
            href="#download"
            className="block text-gray-500 hover:text-[#B48EF7]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Download
          </Link>
          <button className="w-full bg-white text-[#B48EF7] border border-[#B48EF7] px-6 py-3 rounded-full font-medium hover:bg-[#B48EF7] hover:text-white transition-all">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
