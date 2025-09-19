import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const navigationLinks = [
    { name: "About Us", href: "#about" },
    { name: "Machinery", href: "#machinery" },
    { name: "Support Equipment", href: "#support" },
    { name: "Projects", href: "#projects" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    "Horizontal Directional Drilling",
    "Pipeline Installation", 
    "Optical Fiber Networks",
    "Rock Drilling",
    "Pipe Jacking",
    "Microtunneling"
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" }
  ];

  return (
    <footer className="bg-industrial text-industrial-foreground">
      {/* Main Footer Content */}
      <div className="section-padding border-b border-white/10">
        <div className="container-industrial">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">OVERSEAS</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Trenchless Technology Solutions
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Leading provider of specialized drilling and trenchless technology solutions 
                  with 30+ years of experience across four countries.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-300">
                  <Phone className="h-4 w-4 mr-3 text-accent" />
                  <span>UAE: +971-XXX-XXXX | KSA: +966-XXX-XXXX</span>
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <Mail className="h-4 w-4 mr-3 text-accent" />
                  <span>info@bluediamondcontracting.com</span>
                </div>
                <div className="flex items-start text-sm text-gray-300">
                  <MapPin className="h-4 w-4 mr-3 text-accent mt-0.5 flex-shrink-0" />
                  <span>Operating in India, USA, UAE & Saudi Arabia</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navigationLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-accent transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-gray-300 text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Connect With Us</h4>
              
              {/* Business Hours */}
              <div className="mb-6">
                <h5 className="text-sm font-semibold text-accent mb-3">Business Hours</h5>
                <div className="space-y-1 text-sm text-gray-300">
                  <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 4:00 PM</p>
                  <p className="text-accent">24/7 Emergency Support</p>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h5 className="text-sm font-semibold text-accent mb-3">Follow Us</h5>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-accent hover:bg-accent/20 transition-all duration-300 hover:scale-110"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-6">
        <div className="container-industrial">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <p>&copy; {new Date().getFullYear()} Overseas. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-accent transition-colors">Safety Standards</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;