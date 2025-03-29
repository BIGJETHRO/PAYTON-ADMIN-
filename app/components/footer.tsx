"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="mb-8 md:mb-0">
            <Image src={"/Payton Logo.svg"} alt="Logo" height={50} width={50} />

            <p className="text-gray-400 mb-6">
              The smarter way to pay bills, recharge airtime, and manage all
              your payments in one secure app.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-gray-400 hover:text-[#B48EF7] transition-colors"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#B48EF7] transition-colors"
              >
                <FaTwitter />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#B48EF7] transition-colors"
              >
                <FaInstagram />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#B48EF7] transition-colors"
              >
                <FaLinkedinIn />
              </Link>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#features"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="#download"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Download
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="about-us"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="privacy-policy"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Partners
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-[#B48EF7] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact and Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Stay Connected</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for tips and updates
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-gray-700 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#B48EF7]"
              />
              <button className="bg-[#B48EF7] rounded-r-lg px-4 py-2 text-white font-medium hover:bg-opacity-90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Payton. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="#"
              className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
            >
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
