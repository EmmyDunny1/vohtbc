"use client";

import { useState, FC, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

interface DropdownProps {
  label: string;
  menu: string;
  items: { name: string; href: string }[];
  openMenu: string | null;
  toggleMenu: (menu: string) => void;
}

const Dropdown: FC<DropdownProps> = ({ label, menu, items, openMenu, toggleMenu }) => (
  <div className="relative">
    <button
      onClick={() => toggleMenu(menu)}
      className="flex items-center gap-1 hover:text-[#B80000] transition"
    >
      {label} <ChevronDown size={16} />
    </button>

    <div
      className={`
        absolute bg-white shadow-xl rounded-md py-3 w-52 mt-3 z-40 transition-all duration-300
        ${openMenu === menu ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none -translate-y-3"}
      `}
    >
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="block px-4 py-2 hover:bg-gray-100">
          {item.name}
        </Link>
      ))}
    </div>
  </div>
);

const Header: FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const toggleMobileDropdown = (menu: string) => {
    setMobileDropdown(mobileDropdown === menu ? null : menu);
  };

  return (
    <header className="w-full shadow-md">

      {/* TOP SOCIAL BAR */}
      <div className="bg-gray-600 text-white px-6 py-2 flex justify-between items-center">
        <div className="flex gap-4 text-lg">
          <Link href="#"><i className="ri-facebook-fill"></i></Link>
          <Link href="#"><i className="ri-twitter-x-line"></i></Link>
          <Link href="#"><i className="ri-instagram-line"></i></Link>
          <Link href="#"><i className="ri-linkedin-fill"></i></Link>
          <Link href="#"><i className="ri-youtube-fill"></i></Link>
        </div>

        <Link
          href="/apply"
          className="bg-[#B80000] text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition"
        >
          Enroll at VOHTBC
        </Link>
      </div>

      {/* LOGO + NAV */}
      <div className="bg-white px-6 py-3 flex justify-between items-center border-b border-gray-200">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <img
            src="assets/vohbtc-logo.png"
            alt="VOHTBC Logo"
            className="w-40 h-auto md:w-40 -ml-2 md:ml-0"
          />
          <div className="-ml-9">
            <h1 className="font-bold text-sm text-gray-800 leading-tight">
              VOICE OF HIS COMING <br />
              <span className="text-rose-600">THEOLOGICAL</span> <br />
              BIBLE COLLEGE
            </h1>
          </div>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-700"
        >
          {mobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-6 text-gray-800 font-medium">
          <Link href="/" className="hover:text-[#B80000] transition">Home</Link>

          <Dropdown
            label="About"
            menu="about"
            openMenu={openMenu}
            toggleMenu={toggleMenu}
            items={[
              { name: "History", href: "/about/history" },
              { name: "Mission & Vision", href: "/about/mission" },
              { name: "Leadership", href: "/about/leadership" },
            ]}
          />

          <Dropdown
            label="Academics"
            menu="academics"
            openMenu={openMenu}
            toggleMenu={toggleMenu}
            items={[
              { name: "Programmes", href: "/academics/programs" },
            ]}
          />

          <Link href="/library" className="hover:text-[#B80000] transition">Library</Link>

          <Dropdown
            label="Student Resources"
            menu="students"
            openMenu={openMenu}
            toggleMenu={toggleMenu}
            items={[
              { name: "Forms", href: "/students/portal" },
            ]}
          />

          <Link href="/contact" className="hover:text-[#B80000] transition">Contact</Link>
          <Link href="/portal" className="hover:text-[#B80000] transition">Portal</Link>
        </nav>
      </div>

      {/* MOBILE MENU (FULL SCREEN + RESTORED LOGO & TOGGLE) */}
      <div
        className={`
          fixed inset-0 h-screen z-50 bg-white md:hidden 
          transition-all duration-500 ease-in-out
          ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >

        {/* LOGO + CLOSE BUTTON INSIDE MOBILE MENU */}
        <div className="flex justify-between items-center px-6 pt-6 pb-4 border-b border-gray-200">
          <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center">
            <img
              src="assets/vohbtc-logo.png"
              alt="VOHTBC Logo"
              className="w-36 h-auto -ml-2"
            />
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            className="text-gray-700"
          >
            <X size={32} />
          </button>
        </div>

        {/* MENU ITEMS */}
        <div className="flex flex-col py-6 px-6 space-y-4 text-gray-800 font-medium overflow-hidden">

          <Link href="/" onClick={() => setMobileOpen(false)} className="pb-2 border-b border-red-600">
            Home
          </Link>

          {/* ABOUT */}
          <div className="pb-2 border-b border-red-600">
            <button
              onClick={() => toggleMobileDropdown("about")}
              className="w-full flex justify-between items-center"
            >
              About <ChevronDown size={16} />
            </button>

            <div
              className={`transition-all overflow-hidden pl-4 ${
                mobileDropdown === "about" ? "max-h-40 mt-2" : "max-h-0"
              }`}
            >
              <Link href="/about/history" className="block py-1" onClick={() => setMobileOpen(false)}>History</Link>
              <Link href="/about/mission" className="block py-1" onClick={() => setMobileOpen(false)}>Mission & Vision</Link>
              <Link href="/about/leadership" className="block py-1" onClick={() => setMobileOpen(false)}>Leadership</Link>
            </div>
          </div>

          {/* ACADEMICS */}
          <div className="pb-2 border-b border-red-600">
            <button
              onClick={() => toggleMobileDropdown("academics")}
              className="w-full flex justify-between items-center"
            >
              Academics <ChevronDown size={16} />
            </button>

            <div
              className={`transition-all overflow-hidden pl-4 ${
                mobileDropdown === "academics" ? "max-h-40 mt-2" : "max-h-0"
              }`}
            >
              <Link href="/academics/programs" className="block py-1" onClick={() => setMobileOpen(false)}>Programmes</Link>
            </div>
          </div>

          <Link href="/library" className="pb-2 border-b border-red-600" onClick={() => setMobileOpen(false)}>
            Library
          </Link>

          {/* STUDENT RESOURCES */}
          <div className="pb-2 border-b border-red-600">
            <button
              onClick={() => toggleMobileDropdown("students")}
              className="w-full flex justify-between items-center"
            >
              Student Resources <ChevronDown size={16} />
            </button>

            <div
              className={`transition-all overflow-hidden pl-4 ${
                mobileDropdown === "students" ? "max-h-40 mt-2" : "max-h-0"
              }`}
            >
              <Link href="/students/portal" className="block py-1" onClick={() => setMobileOpen(false)}>Forms</Link>
            </div>
          </div>

          <Link href="/contact" className="pb-2 border-b border-red-600" onClick={() => setMobileOpen(false)}>
            Contact
          </Link>

          <Link href="/portal" className="pb-2 border-b border-red-600" onClick={() => setMobileOpen(false)}>
            Portal
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
