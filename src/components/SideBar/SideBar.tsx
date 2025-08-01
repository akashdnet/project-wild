"use client";
import React, { useState } from "react";
import Link from "next/link";
import { INavLink } from "@/types/allTypes";
import { Menu, X, Calendar, MapPin, Image, Rocket, Megaphone, Users, Building2 } from "lucide-react";

function SideBar() {
  const navLink: INavLink[] = [
    { id: 1, name: "Events", path: "/dashboard/events", icon: <Calendar size={20} /> },
    { id: 2, name: "Venues", path: "/dashboard/venues", icon: <MapPin size={20} /> },
    { id: 3, name: "Galleries", path: "/dashboard/galleries", icon: <Image size={20} /> },
    { id: 4, name: "Hero", path: "/dashboard/hero-section", icon: <Rocket size={20} /> },
    { id: 6, name: "Ads", path: "/dashboard/ads", icon: <Megaphone size={20} /> },
    { id: 7, name: "Guestlist", path: "/dashboard/guestlist", icon: <Users  size={20} /> },
    { id: 8, name: "Cities", path: "/dashboard/cities", icon: <Building2 size={20} /> },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* ☰ Mobile Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleSidebar}
          className="p-2 text-white bg-black/80 rounded-full shadow-md hover:bg-[#471396]/90 transition duration-200"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* 🧭 Sidebar Component */}
      <header
        className={`fixed inset-y-0 left-0 z-40 flex flex-col justify-between h-full p-6 transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"}
          md:translate-x-0 md:static md:w-64 md:flex-shrink-0
          bg-gradient-to-br from-[#1f1f1f] to-[#471396] backdrop-blur-lg shadow-xl border-r border-white/10 text-white bg-white/10 backdrop-blur-md shadow-lg border border-white/10`}
      >
        <div>
          {/* 🦄 Branding */}
          <div className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400">
            Wild and Free
          </div>

          {/* 🔗 Navigation */}
          <ul className="mt-16 flex flex-col gap-4">
            {navLink.map((nav: INavLink) => (
              <Link
                key={nav.id}
                href={nav.path}
                className="group flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ease-in-out
                bg-white/5 text-white hover:bg-white/10 hover:shadow-lg hover:scale-105"
                onClick={toggleSidebar}
              >
                <li className="text-lg flex items-center gap-3">
                  {nav.icon}
                  <span className="group-hover:text-[#b8a0ff] transition-colors duration-150">
                    {nav.name}
                  </span>
                </li>
              </Link>
            ))}
          </ul>
        </div>
        <div>{/* You can put KindeUserAuthButtons here */}</div>
      </header>
    </>
  );
}

export default SideBar;
