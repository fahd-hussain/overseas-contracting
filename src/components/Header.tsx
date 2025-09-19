import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Machinery", href: "#machinery" },
    { name: "Support Equipment", href: "#support" },
    { name: "Completed Projects", href: "#projects" },
    { name: "Clients", href: "#clients" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <header className="bg-black/50 backdrop-blur-sm shadow-card sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-industrial text-industrial-foreground">
        <div className="container-industrial">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>UAE: +971-XXX-XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>KSA: +966-XXX-XXXX</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@bluediamondcontracting.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container-industrial">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/lovable-uploads/45aa6f9b-a025-453b-960c-dd2cca1131fb.png" 
              alt="Overseas All Inclusive Solutions Logo" 
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white font-medium hover:text-industrial transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button className="btn-industrial hidden md:inline-flex">
              Get a Quote
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white hover:text-industrial"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/50 backdrop-blur-sm border-t border-gray-800">
          <div className="container-industrial py-4">
            <nav className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white font-medium hover:text-industrial transition-colors duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button className="btn-industrial w-full mt-4">
                Get a Quote
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;