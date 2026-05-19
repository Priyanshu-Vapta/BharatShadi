import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "Membership", "About Us", "Contact Us"];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-xl font-bold">
              <span className="text-gray-900">Bharat</span>
              <span className="text-[#D33D53]">shaadi</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className={`text-sm font-medium transition-colors ${
                  link === "Home"
                    ? "text-[#D33D53] border-b-2 border-[#D33D53] pb-0.5"
                    : "text-gray-600 hover:text-[#D33D53]"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => onOpenModal("login")}
              className="px-5 py-2 text-sm font-semibold text-[#D33D53] rounded-md hover:border-[#D33D53] hover:text-[#D33D53] transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => onOpenModal("register")}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#D33D53] rounded-md hover:bg-[#c41845] transition-colors"
            >
              Register
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#D33D53]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-3 pb-4 space-y-2 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="block py-2 text-sm font-medium text-gray-700 hover:text-[#D33D53]"
            >
              {link}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={() => {
                onOpenModal("login");
                setMenuOpen(false);
              }}
              className="w-full py-2 text-sm font-semibold text-[#D33D53] border border-[#D33D53] rounded-md"
            >
              Log In
            </button>
            <button
              onClick={() => {
                onOpenModal("register");
                setMenuOpen(false);
              }}
              className="w-full py-2 text-sm font-semibold text-white bg-[#D33D53] rounded-md"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
