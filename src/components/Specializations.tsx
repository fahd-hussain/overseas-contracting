import { Drill, Layers, Mountain } from "lucide-react";

const Specializations = () => {
  const specializations = [
    {
      icon: Drill,
      title: "Rock Drilling",
      description: "Advanced rock drilling capabilities using specialized equipment designed for challenging geological conditions. Our expertise includes hard rock formations, fractured rock, and mixed soil conditions.",
      features: [
        "Precision drilling in hard rock formations",
        "Advanced bit selection and drilling fluids",
        "Real-time geological assessment",
        "Minimal environmental impact"
      ],
      gradient: "bg-gradient-industrial"
    },
    {
      icon: Layers,
      title: "Pipe Jacking",
      description: "Professional pipe jacking services for large diameter installations under roadways, railways, and waterways. Minimal surface disruption with maximum installation precision.",
      features: [
        "Large diameter pipe installations",
        "Precise alignment and grade control",
        "Minimal surface disruption",
        "Complex crossing solutions"
      ],
      gradient: "bg-gradient-accent"
    },
    {
      icon: Mountain,
      title: "Microtunneling",
      description: "State-of-the-art microtunneling technology for precise underground installations in urban environments. Computer-controlled guidance systems ensure accuracy.",
      features: [
        "Computer-controlled guidance systems",
        "Urban environment specialists",
        "Precise grade and alignment",
        "Environmental protection focus"
      ],
      gradient: "bg-gradient-industrial"
    }
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient-industrial">Specializations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Delivering specialized drilling solutions with cutting-edge technology and decades of experience 
            across the most challenging terrain and project conditions.
          </p>
        </div>

        {/* Specializations Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {specializations.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <div key={index} className="card-industrial overflow-hidden hover-lift group">
                {/* Header with Icon */}
                <div className={`${spec.gradient} p-8 text-white`}>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {spec.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground mb-4">Key Capabilities:</h4>
                    {spec.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <button className="text-primary font-medium hover:text-primary-hover transition-colors">
                      Learn more about {spec.title.toLowerCase()} →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="card-feature">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-lg font-semibold mb-2">Rock Drilling Projects</div>
            <div className="text-sm text-muted-foreground">Completed in challenging geological conditions</div>
          </div>
          <div className="card-feature">
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-lg font-semibold mb-2">Pipe Jacking Installations</div>
            <div className="text-sm text-muted-foreground">Major infrastructure crossings completed</div>
          </div>
          <div className="card-feature">
            <div className="text-3xl font-bold text-primary mb-2">10+</div>
            <div className="text-lg font-semibold mb-2">Microtunneling Projects</div>
            <div className="text-sm text-muted-foreground">Precision urban installations delivered</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specializations;