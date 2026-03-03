import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Menu, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Professional Profile", href: "#profile" },
  { name: "Services", href: "#services" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Videos", href: "#videos" },
  { name: "Contact Us", href: "#contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Detect scroll position to toggle transparent vs opaque header
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initialise on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages that have a full background-image hero at the top
  const hasHeroBackground =
    location.pathname === "/" || location.pathname.startsWith("/services/");
  const transparent = hasHeroBackground && !isScrolled && !isMenuOpen;

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (location.pathname === "/") {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/" + href);
    }
  };

  const handleBookAppointment = () => {
    setIsMenuOpen(false);
    if (location.pathname === "/") {
      document.querySelector("#appointment")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#appointment");
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${transparent
        ? "bg-transparent border-transparent"
        : "bg-card/95 backdrop-blur-md border-b border-border shadow-sm"
        }`}
    >
      {/* Top bar — hidden when transparent (over hero) */}
      <AnimatePresence>
        {!transparent && (
          <motion.div
            key="topbar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-primary/5 overflow-hidden"
          >
            <div className="container flex justify-between items-center text-sm py-2">
              <div className="flex items-center gap-6">
                <a
                  href="tel:7208844245"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">Call Us: 7208844245</span>
                </a>
                <a
                  href="mailto:drnavita.nv@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="hidden md:inline">drnavita.nv@gmail.com</span>
                </a>
              </div>
              <Button
                variant="hero"
                size="sm"
                onClick={handleBookAppointment}
                className="hidden sm:flex"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main nav */}
      <div className="container py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-display font-bold text-lg">NV</span>
              </div>
              <div>
                <p
                  className={`font-display font-bold text-base leading-tight transition-colors duration-300 ${transparent ? "text-white" : "text-foreground"
                    }`}
                >
                  Dr. Navita Purohit Vyas
                </p>
                <p
                  className={`text-xs transition-colors duration-300 ${transparent ? "text-white/70" : "text-muted-foreground"
                    }`}
                >
                  Pain and Palliative Medicine Specialist
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.button
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${transparent
                  ? "text-white/90 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  }`}
              >
                {link.name}
              </motion.button>
            ))}
            {/* Show book appointment button in nav when transparent (top bar hidden) */}
            {transparent && (
              <Button
                variant="hero"
                size="sm"
                onClick={handleBookAppointment}
                className="ml-2 bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Button>
            )}
          </nav>

          {/* Mobile menu toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${transparent ? "text-white hover:bg-white/10" : "hover:bg-primary/5"
              }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card overflow-hidden"
          >
            <nav className="container py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="px-4 py-3 text-left text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300"
                >
                  {link.name}
                </button>
              ))}
              <Button
                variant="hero"
                size="lg"
                onClick={handleBookAppointment}
                className="mt-2"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
