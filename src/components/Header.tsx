import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-2xl font-bold text-brand-primary">NIHT Digital</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#courses" className="text-gray-700 hover:text-brand-primary">Courses</a>
          <a href="#placements" className="text-gray-700 hover:text-brand-primary">Placements</a>
          <a href="#about" className="text-gray-700 hover:text-brand-primary">About</a>
          <a href="#contact" className="text-gray-700 hover:text-brand-primary">Contact</a>
          <Button variant="cta" size="sm" className="ml-4">Enroll Now</Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-lg">
          <nav className="flex flex-col items-center py-4 space-y-4">
            <a href="#courses" className="text-gray-700 hover:text-brand-primary">Courses</a>
            <a href="#placements" className="text-gray-700 hover:text-brand-primary">Placements</a>
            <a href="#about" className="text-gray-700 hover:text-brand-primary">About</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-primary">Contact</a>
            <Button variant="cta" size="sm">Enroll Now</Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
