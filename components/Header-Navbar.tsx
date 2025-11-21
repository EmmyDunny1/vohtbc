"use client";

import { useState, FC } from "react";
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

    {/* Desktop Dropdown */}
    <div
      className={`
        absolute bg-white shadow-xl rounded-md py-3 w-52 mt-3 z-40 transition-all duration-300
        ${openMenu === menu ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none -translate-y-3"}
      `}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="block px-4 py-2 hover:bg-gray-100"
        >
          {item.name}
        </Link>
      ))}
    </div>
  </div>
);

const Header: FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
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

      {/* LOGO + NAV SECTION */}
      <div className="bg-white px-6 py-3 flex justify-between items-center border-b border-gray-200">

        {/* LOGO */}
        <Link href="/" className="flex items-center ">
          <img
            src="assets/vohbtc-logo.png"
            alt="VOHTBC Logo"
            className="w-40 h-auto"
          />
          <div className="-ml-9">
            <h1 className="font-bold text-sm text-gray-800 leading-tight">
              VOICE OF HIS COMING <br />
              <span className="text-rose-600">THEOLOGICAL</span> <br />
              BIBLE COLLEGE
            </h1>
          </div>
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-700"
        >
          {mobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-6 text-gray-800 font-medium">

          <Link href="/" className="hover:text-[#B80000] transition ">
            Home
          </Link>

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

          <Link href="/library" className="hover:text-[#B80000] transition">
            Library
          </Link>

          <Dropdown
            label="Student Resources"
            menu="students"
            openMenu={openMenu}
            toggleMenu={toggleMenu}
            items={[
              { name: "Forms", href: "/students/portal" },
            ]}
          />

          <Link href="/contact" className="hover:text-[#B80000] transition">
            Contact
          </Link>

          <Link href="/portal" className="hover:text-[#B80000] transition">
            Portal
          </Link>
        </nav>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden bg-white h-full shadow-lg overflow-hidden transition-all duration-500
          ${mobileOpen ? "max-h-full opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="flex flex-col py-4 px-6 space-y-4 text-gray-800 font-medium">

          <Link href="/" className="hover:text-[#B80000] transition">
            Home
          </Link>

          {/* MOBILE DROPDOWNS */}
          <details className="group">
            <summary className="cursor-pointer flex justify-between items-center">
              About <ChevronDown size={16} />
            </summary>
            <div className="pl-4 mt-2 space-y-2">
              <Link href="/about/history">History</Link>
              <Link href="/about/mission">Mission & Vision</Link>
              <Link href="/about/leadership">Leadership</Link>
            </div>
          </details>

          <details className="group">
            <summary className="cursor-pointer flex justify-between items-center">
              Academics <ChevronDown size={16} />
            </summary>
            <div className="pl-4 mt-2 space-y-2">
              <Link href="/academics/programs">Programmes</Link>
            </div>
          </details>

          <Link href="/library" className="hover:text-[#B80000] transition">
            Library
          </Link>

          <details className="group">
            <summary className="cursor-pointer flex justify-between items-center">
              Student Resources <ChevronDown size={16} />
            </summary>
            <div className="pl-4 mt-2 space-y-2">
              <Link href="/students/portal">Forms</Link>
            </div>
          </details>

          <Link href="/contact" className="hover:text-[#B80000] transition">
            Contact
          </Link>

          <Link href="/portal" className="hover:text-[#B80000] transition">
            Portal
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
