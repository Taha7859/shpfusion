"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Briefcase,
  Users,
  Phone,
  Layers,
} from "lucide-react";
import { FaHome } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const pathname = usePathname();

  // 🔹 Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔹 Auto-close menu on route change
  useEffect(() => {
    setOpen(false);
    setMobileDropdown(false);
    setDropdown(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-[#0d1323]/80 to-[#0d1323]/80 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-[#030a1d] to-[#030a1d]"
      } text-white`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo/logo1.png"
            alt="ShpFusion Logo"
            width={40}
            height={40}
            className="rounded"
            priority
          />
          <span className="text-xl font-semibold">
            ShpFusion <span className="text-sky-400">Ltd.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 relative z-50">
          <Link href="/" className="flex items-center gap-2 hover:text-sky-400 font-semibold">
            <FaHome size={18} /> Home
          </Link>

          <div
            className="relative group"
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}
          >
            <button className="flex items-center space-x-1 hover:text-sky-400 font-semibold">
              <Layers size={18} /> <span>Services</span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  dropdown ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
            <div
              className={`absolute left-0 mt-3 w-52 bg-[#0d1323] border border-gray-700 rounded-lg shadow-lg transition-all duration-300 transform ${
                dropdown
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-3 invisible"
              }`}
            >
              <Link href="/services/graphics" className="block px-4 py-2 hover:bg-sky-600/30">Stream Graphics</Link>
              <Link href="/services/character-design" className="block px-4 py-2 hover:bg-sky-600/30">Character Design</Link>
              <Link href="/services/logo-branding" className="block px-4 py-2 hover:bg-sky-600/30">Business Logo & Branding</Link>
              <Link href="/services/web-development" className="block px-4 py-2 hover:bg-sky-600/30">Web Development</Link>
              <Link href="/services/digital-marketing" className="block px-4 py-2 hover:bg-sky-600/30">Digital Marketing</Link>
              <Link href="/services/EcommerceVirtualAssistant" className="block px-4 py-2 hover:bg-sky-600/30">E-Commerce (Virtual Assistant)</Link>
              <Link href="/services/BusinessDataAnalytics" className="block px-4 py-2 hover:bg-sky-600/30">Business Data Analytics</Link>
              <Link href="/services/book-keeping" className="block px-4 py-2 hover:bg-sky-600/30">Book Keeping Services</Link>
            </div>
          </div>

          <Link href="/about-us" className="flex items-center gap-2 hover:text-sky-400 font-semibold">
            <Users size={18} /> About Us
          </Link>
          <Link href="/contact" className="flex items-center gap-2 hover:text-sky-400 font-semibold">
            <Phone size={18} /> Contact
          </Link>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0d1323]/95 px-6 pb-4 space-y-3 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 hover:text-sky-400">
            <Home size={18} /> Home
          </Link>

          <div>
            <button
              className="flex items-center justify-between w-full font-semibold hover:text-sky-400"
              onClick={() => setMobileDropdown(!mobileDropdown)}
            >
              <span className="flex items-center gap-2">
                <Briefcase size={18} /> Services
              </span>
              <ChevronRight
                size={18}
                className={`transition-transform duration-300 ${
                  mobileDropdown ? "rotate-90" : ""
                }`}
              />
            </button>

            {mobileDropdown && (
              <div className="pl-4 mt-2 space-y-2 text-gray-300">
                <Link href="/services/graphics" className="block px-4 py-2 hover:bg-sky-600/30">Stream Graphics</Link>
                <Link href="/services/character-design" className="block px-4 py-2 hover:bg-sky-600/30">Character Design</Link>
                <Link href="/services/logo-branding" className="block px-4 py-2 hover:text-white">Business Logo & Branding</Link>
                <Link href="/services/web-development" className="block px-4 py-2 hover:text-white">Web Development</Link>
                <Link href="/services/digital-marketing" className="block px-4 py-2 hover:text-white">Digital Marketing</Link>
                <Link href="/services/EcommerceVirtualAssistant" className="block px-4 py-2 hover:text-white">E-Commerce (Virtual Assistant)</Link>
                <Link href="/services/BusinessDataAnalytics" className="block px-4 py-2 hover:text-white">Business Data Analytics</Link>
                <Link href="/services/book-keeping" className="block px-4 py-2 hover:text-white">Book Keeping Services</Link>
              </div>
            )}
          </div>

          <Link href="/about-us" className="flex items-center gap-2 hover:text-sky-400">
            <Users size={18} /> About Us
          </Link>
          <Link href="/contact" className="flex items-center gap-2 hover:text-sky-400">
            <Phone size={18} /> Contact
          </Link>
        </div>
      )}
    </header>
  );
}
