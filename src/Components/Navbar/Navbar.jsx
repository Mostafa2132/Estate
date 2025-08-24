"use client";
import { useState } from "react";
import { navLinks } from "../../../Data/Data";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md shadow-md"
      role="banner"
    >
      <nav
        className="relative max-w-[85rem] w-full flex flex-wrap lg:grid lg:grid-cols-12 basis-full items-center px-4 md:px-6 lg:px-8 mx-auto py-4"
        role="navigation"
        aria-label="Main Navigation"
      >
        {/* Logo */}
        <div className="lg:col-span-3 flex items-center">
          <a
            href="/"
            aria-label="Go to homepage"
            className="flex items-center gap-2"
          >
            <img
              src="imgs/logo.webp"
              alt="Website Logo"
              width={120}
              height={40}
              loading="lazy"
              className="rounded-md"
            />
          </a>
        </div>

        {/* Buttons (Right Side) */}
        <div className="flex items-center gap-x-3 ms-auto lg:ps-6 lg:order-3 lg:col-span-3">
          <button
            type="button"
            className="py-2 px-6 inline-flex items-center gap-x-2 text-sm font-medium rounded-full text-black bg-white hover:bg-gray-100 transition"
            aria-label="Sign up for an account"
          >
            Sign up
          </button>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="size-10 flex justify-center items-center rounded-md border border-gray-400 text-white hover:bg-gray-800 transition"
              aria-label="Toggle navigation menu"
              onClick={() => setIsOpen(!isOpen)}
            >
              {!isOpen ? (
                // Burger icon
                <svg
                  className="size-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <line x1={3} y1={6} x2={21} y2={6} />
                  <line x1={3} y1={12} x2={21} y2={12} />
                  <line x1={3} y1={18} x2={21} y2={18} />
                </svg>
              ) : (
                // Close icon
                <svg
                  className="size-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Nav Links */}
        <motion.div
          id="mobile-nav"
          className={`${
            isOpen ? "block" : "hidden"
          } lg:block transition-all duration-300 basis-full grow lg:w-auto lg:basis-auto lg:order-2 lg:col-span-6`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ul className="flex flex-col gap-y-4 mt-5 lg:flex-row lg:justify-center lg:items-center lg:gap-x-8 lg:mt-0">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <a
                  href={link.id}
                  className="relative inline-block text-lg text-gray-200 font-medium transition hover:text-sky-400 before:absolute before:-bottom-2 before:h-0.5 before:w-full before:origin-left before:scale-x-0 before:bg-sky-400 before:transition-transform before:duration-300 hover:before:scale-x-100"
                >
                  {link.title}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </nav>
    </header>
  );
}
