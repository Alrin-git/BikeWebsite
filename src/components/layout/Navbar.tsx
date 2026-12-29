import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronDown,
  Mountain,
  Bike,
  Route,
  CarFront,
  Zap,
  Menu,
  X,
} from "lucide-react";

import logo from "../../assets/images/logos/logo.jpg";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileBikesOpen, setMobileBikesOpen] = useState(false);

  const navLink =
    "relative py-8 text-lg font-medium text-gray-700 transition duration-300 hover:text-blue-600";

  const dropdownItem =
    "flex items-center gap-3 px-5 py-3 text-gray-700 transition duration-200 hover:bg-blue-50 hover:text-blue-600";

  const mobileLink =
    "block border-b border-gray-100 px-6 py-4 text-lg font-medium text-gray-700 hover:bg-gray-50";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-lg">

      {/* Desktop / Mobile Header */}
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:px-8">

        {/* Logo */}
        <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>
          <img
            src={logo}
            alt="Ray & Sons Logo"
            className="h-14 w-auto sm:h-16"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 lg:flex">

          <NavLink className={navLink} to="/">
            Home
          </NavLink>

          {/* Desktop Bikes Dropdown */}
          <div className="group relative">

            <NavLink
              to="/bikes"
              className={`${navLink} flex items-center gap-1`}
            >
              Bikes

              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </NavLink>

            <div
              className="
                invisible absolute left-1/2 top-full mt-2
                w-64 -translate-x-1/2
                overflow-hidden
                rounded-xl
                border border-gray-200
                bg-white
                shadow-xl
                opacity-0
                transition-all
                duration-200
                group-hover:visible
                group-hover:translate-y-1
                group-hover:opacity-100
              "
            >

              <NavLink to="/bikes/mountain" className={dropdownItem}>
                <Mountain size={20} />
                Mountain Bikes
              </NavLink>

              <NavLink to="/bikes/gravel" className={dropdownItem}>
                <Route size={20} />
                Gravel Bikes
              </NavLink>

              <NavLink to="/bikes/road" className={dropdownItem}>
                <Bike size={20} />
                Road Bikes
              </NavLink>

              <NavLink to="/bikes/hybrid" className={dropdownItem}>
                <Bike size={20} />
                Hybrid Bikes
              </NavLink>

              <NavLink to="/bikes/city" className={dropdownItem}>
                <CarFront size={20} />
                City Bikes
              </NavLink>

              <NavLink to="/bikes/e-bikes" className={dropdownItem}>
                <Zap size={20} />
                E-Bikes
              </NavLink>

            </div>

          </div>

          <NavLink className={navLink} to="/services">
            Services
          </NavLink>

          <NavLink className={navLink} to="/about">
            About
          </NavLink>

          <NavLink className={navLink} to="/contact">
            Contact
          </NavLink>

        </nav>

        {/* Desktop Visit Shop Button */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=183+Main+St+Maynard+MA"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-blue-700 lg:block"
        >
          Visit Shop
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">

          <NavLink
            to="/"
            className={mobileLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </NavLink>

          {/* Mobile Bikes Dropdown */}
          <div>

            <button
              onClick={() => setMobileBikesOpen(!mobileBikesOpen)}
              className="flex w-full items-center justify-between border-b border-gray-100 px-6 py-4 text-left text-lg font-medium text-gray-700 hover:bg-gray-50"
            >
              Bikes

              <ChevronDown
                size={20}
                className={`transition-transform ${
                  mobileBikesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileBikesOpen && (
              <div className="bg-gray-50">

                <NavLink
                  to="/bikes/mountain"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Mountain className="mr-3 inline" size={20} />
                  Mountain Bikes
                </NavLink>

                <NavLink
                  to="/bikes/gravel"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Route className="mr-3 inline" size={20} />
                  Gravel Bikes
                </NavLink>

                <NavLink
                  to="/bikes/road"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Bike className="mr-3 inline" size={20} />
                  Road Bikes
                </NavLink>

                <NavLink
                  to="/bikes/hybrid"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Bike className="mr-3 inline" size={20} />
                  Hybrid Bikes
                </NavLink>

                <NavLink
                  to="/bikes/city"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CarFront className="mr-3 inline" size={20} />
                  City Bikes
                </NavLink>

                <NavLink
                  to="/bikes/e-bikes"
                  className={mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Zap className="mr-3 inline" size={20} />
                  E-Bikes
                </NavLink>

              </div>
            )}

          </div>

          <NavLink
            to="/services"
            className={mobileLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </NavLink>

          <NavLink
            to="/about"
            className={mobileLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={mobileLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </NavLink>

          {/* Mobile Visit Shop Button */}
          <div className="p-6">

            <a
              href="https://www.google.com/maps/search/?api=1&query=183+Main+St+Maynard+MA"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Visit Shop
            </a>

          </div>

        </div>
      )}

    </header>
  );
}