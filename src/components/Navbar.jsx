import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 mt-2">
      <div className="flex items-center justify-end px-6 py-4 gap-4 bg-transparent">
        {/* Inline menu — shows on toggle, right-aligned */}
        {isOpen && (
          <div className="flex items-center gap-8 text-[#1a1a1a] text-[16px] font-medium whitespace-nowrap bg-transparent">
            <a href="#services" className="hover:text-orange-500 transition">
              Services
            </a>
            <a href="#stories" className="hover:text-orange-500 transition">
              Their Stories
            </a>
            <a href="#ourstory" className="hover:text-orange-500 transition">
              Our Story
            </a>
            <a href="#varnan" className="hover:text-orange-500 transition">
              Varnan
            </a>

            <button className="flex items-center bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
              Let’s Talk
              <Mail className="ml-2 w-4 h-4" />
            </button>
          </div>
        )}

        {/* Toggle button */}
        <button
          onClick={toggleMenu}
          className="bg-[#09223a]/80 backdrop-blur-md p-2 rounded-md transition duration-300 hover:scale-110 shrink-0"
        >
          {isOpen ? (
            <X className="text-white w-5 h-5" />
          ) : (
            <Menu className="text-white w-5 h-5" />
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
