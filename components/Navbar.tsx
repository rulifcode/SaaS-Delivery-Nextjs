"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-5">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9"
                stroke="#5752DA"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-white font-bold text-xl leading-none">SaaS</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {["Solutions", "Products", "About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-6 py-2 bg-white text-[#5752DA] font-semibold rounded-lg text-sm hover:bg-gray-100 transition-colors">
            Login
          </button>
          <button className="px-6 py-2 bg-orange-500 text-white font-semibold rounded-lg text-sm hover:bg-orange-600 transition-colors">
            Sign up
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-4 bg-white/10 backdrop-blur rounded-xl p-4 flex flex-col gap-3">
          {["Solutions", "Products", "About", "Contact"].map((item) => (
            <a key={item} href="#" className="text-white text-sm font-medium py-1">
              {item}
            </a>
          ))}
          <div className="flex gap-3 mt-2">
            <button className="flex-1 py-2 bg-white text-[#5752DA] font-semibold rounded-lg text-sm">
              Login
            </button>
            <button className="flex-1 py-2 bg-orange-500 text-white font-semibold rounded-lg text-sm">
              Sign up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}