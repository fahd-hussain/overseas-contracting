import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench, Gauge, MapPin } from "lucide-react";

const Machinery = () => {
  const machineryData = [
    {
      name: "Ditch Witch JT 100",
      capability: "Large Scale HDD Operations",
      specs: "100,000 lbs thrust/pullback, 1000 GPM mud flow",
      description: "Heavy-duty directional drilling for large diameter pipe installations and long-distance boring projects."
    },
    {
      name: "Ditch Witch AT-60",
      capability: "All-Terrain Drilling",
      specs: "60,000 lbs thrust/pullback, 600 GPM mud flow",
      description: "Versatile all-terrain drilling rig designed for challenging ground conditions and precise navigation."
    },
    {
      name: "Ditch Witch 4020 AT",
      capability: "Mid-Size Precision Drilling",
      specs: "40,000 lbs thrust/pullback, 400 GPM mud flow", 
      description: "Perfect balance of power and maneuverability for medium-scale drilling operations."
    },
    {
      name: "Ditch Witch AT-3020",
      capability: "Compact All-Terrain",
      specs: "30,000 lbs thrust/pullback, 300 GPM mud flow",
      description: "Compact design with full all-terrain capabilities for urban and confined space drilling."
    },
    {
      name: "Ditch Witch 2720 MACH 1",
      capability: "High-Speed Drilling",
      specs: "27,000 lbs thrust/pullback, Advanced Navigation",
      description: "High-performance drilling with advanced tracking and navigation systems for precision boring."
    },
    {
      name: "Ditch Witch JT 2720", 
      capability: "Versatile Operations",
      specs: "27,000 lbs thrust/pullback, Multi-terrain capable",
      description: "Reliable and versatile drilling solution for diverse project requirements and terrain conditions."
    }
  ];

  return (
    <section id="machinery" className="section-padding bg-background">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient-industrial">Machinery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            State-of-the-art drilling equipment engineered for precision, reliability, and performance 
            across all terrains and project requirements.
          </p>
        </div>

        {/* Machinery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {machineryData.map((machine, index) => (
            <div key={index} className="card-industrial p-6 hover-lift group">
              {/* Machine Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <Wrench className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                    Available
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {machine.name}
                </h3>
                <p className="text-primary font-semibold text-sm mb-4">
                  {machine.capability}
                </p>
              </div>

              {/* Specifications */}
              <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center mb-2">
                  <Gauge className="h-4 w-4 text-muted-foreground mr-2" />
                  <span className="text-sm font-medium">Specifications</span>
                </div>
                <p className="text-sm text-muted-foreground">{machine.specs}</p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {machine.description}
              </p>

              {/* Action Button */}
              <Button 
                className="w-full btn-outline-industrial group-hover:btn-industrial transition-all"
              >
                <MapPin className="mr-2 h-4 w-4" />
                Request Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-industrial rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Need Custom Drilling Solutions?
            </h3>
            <p className="text-xl mb-6 text-gray-200">
              Contact our technical team for specialized equipment recommendations and project consultation.
            </p>
            <Button 
              size="lg" 
              className="btn-accent text-lg px-8 py-4 hover-lift"
            >
              Speak with Expert
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Machinery;