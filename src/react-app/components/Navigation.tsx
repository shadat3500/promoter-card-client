import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Link } from "react-router";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

interface Props {
  onOpenModal: () => void;
}

export default function Navigation({ onOpenModal }: Props) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-4 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center glow-gold-sm group-hover:glow-gold transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-slate-800">
            Promoter<span className="text-gradient-orange">Card</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-600 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/promoterlogin"
            className="text-slate-600 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
          >
            Venue Login
          </Link>
          <button
            onClick={onOpenModal}
            className="text-slate-600 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
          >
            Book a Demo
          </button>
          <button
            onClick={onOpenModal}
            className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl text-sm transition-all duration-300 hover:from-orange-400 hover:to-amber-400 hover:scale-105 glow-gold-sm"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-slate-700 p-2"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 border-b border-slate-200 shadow-lg" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-slate-600 hover:text-orange-500 transition-colors duration-300 font-medium py-2"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-slate-200">
            <Link
              to="/promoterlogin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-center py-3 text-slate-600 hover:text-orange-500 transition-colors"
            >
              Venue Login
            </Link>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onOpenModal(); }}
              className="text-center py-3 text-slate-600 hover:text-orange-500 transition-colors"
            >
              Book a Demo
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onOpenModal(); }}
              className="text-center py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
