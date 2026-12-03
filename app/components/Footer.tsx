"use client";

import {
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Link from "next/link";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Logo footer />
            <p className="text-sm leading-relaxed my-4 w-[100%] sm:w-[90%] md:w-[80%] lg:w-[60%]">
              Kodion Softwares is a full-service software development company
              specializing in web applications, mobile apps, AI solutions, and
              cloud infrastructure.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://www.linkedin.com/company/kodion-softwares"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kodion Softwares on LinkedIn"
                className="text-gray-100 hover:text-primary-400 transition-colors"
              >
                <FaLinkedin className="sm:text-xl text-2xl" aria-hidden="true" />
              </Link>
              <Link
                href="https://www.facebook.com/kodionsoftwares/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kodion Softwares on Facebook"
                className="text-gray-100 hover:text-primary-400 transition-colors"
              >
                <FaFacebook className="sm:text-xl text-2xl" aria-hidden="true" />
              </Link>
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-bold text-lg mb-4">Quick Links</p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              {/* <li>
                <Link
                  href="/blog"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  Industries
                </Link>
              </li> */}
              {/* <li>
                <Link
                  href="/careers"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  Careers
                </Link>
              </li> */}
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary-500 transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-bold text-lg mb-4">Services</p>
            <ul className="space-y-2 text-md">
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="hover:text-primary-400 transition-colors cursor-pointer"
                >
                  Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-technologies"
                  className="hover:text-primary-400 transition-colors cursor-pointer"
                >
                  Technologies
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-development"
                  className="hover:text-primary-400 transition-colors cursor-pointer"
                >
                  AI & Cloud
                </Link>
              </li>
              <li>
                <Link
                  href="/services/digital-marketing"
                  className="hover:text-primary-400 transition-colors cursor-pointer"
                >
                  Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-white font-bold text-lg mb-4">Contact Us</p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-primary-300 mt-1 mr-3 flex-shrink-0" />
                <span className="text-sm">
                  A-614, Bestech Business Tower, Sector 66, Mohali, Punjab
                  160055, India
                </span>
              </li>
              <li className="flex items-center">
                <FaPhoneAlt  className="text-primary-300 mr-3 flex-shrink-0" />
                <Link
                  href="tel:+919781673003"
                  className="hover:text-primary-400 transition-colors duration-300"
                >
                  +91 97816-73003
                </Link>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-primary-300 mr-3 flex-shrink-0" />
                <Link
                  href="mailto:info@kodionsoftwares.com"
                  className="hover:text-primary-400 transition-colors duration-300 break-all sm:break-normal"
                >
                  info@kodionsoftwares.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4 mt-5 text-center text-sm border-t border-transparent bg-[linear-gradient(to_right,rgba(0,0,0,0.35),transparent)] bg-[length:100%_1px] bg-no-repeat bg-top dark:border-gray-700 dark:bg-none">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Kodion Softwares Pvt Ltd. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
