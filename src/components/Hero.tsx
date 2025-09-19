import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-drilling.jpg";

const Hero = () => {
  const locations = ["India", "USA", "UAE", "Saudi Arabia (KSA)"];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Industrial drilling machinery at construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-industrial text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Main Headlines */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            TRENCHLESS SOLUTIONS
            <br />
            <span className="text-gradient-accent">FOR ALL TERRAINS</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-8 text-accent">
            Specialized in Rock Drilling
          </h2>

          <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            30+ years of expertise in trenchless technology, horizontal directional drilling, 
            and specialized drilling solutions across multiple continents.
          </p>

          {/* Operating Locations */}
          <div className="flex items-center justify-center mb-8">
            <MapPin className="h-5 w-5 mr-2 text-accent" />
            <span className="text-lg font-medium">Operating in: </span>
            <div className="ml-2 flex flex-wrap items-center gap-2">
              {locations.map((location, index) => (
                <span key={location} className="text-accent font-semibold">
                  {location}
                  {index < locations.length - 1 && <span className="text-white mx-1">•</span>}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="btn-industrial text-lg px-8 py-4 hover-lift"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="btn-outline-industrial text-lg px-8 py-4 hover-lift border-white text-white hover:bg-white hover:text-industrial"
            >
              Submit Now
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">30+</div>
              <div className="text-sm text-gray-200">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">4</div>
              <div className="text-sm text-gray-200">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-sm text-gray-200">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-gray-200">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-white/30 rounded-full">
          <div className="w-1 h-8 bg-accent rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;