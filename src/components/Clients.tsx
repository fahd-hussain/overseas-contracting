const Clients = () => {
  // Using placeholder company names - in production these would be actual client logos
  const clients = [
    { name: "TechCorp Solutions", logo: "TC" },
    { name: "Global Infrastructure", logo: "GI" },
    { name: "Metro Authority", logo: "MA" },
    { name: "Energy Dynamics", logo: "ED" },
    { name: "Telecom Networks", logo: "TN" },
    { name: "Urban Development", logo: "UD" },
    { name: "Pipeline Systems", logo: "PS" },
    { name: "Fiber Solutions", logo: "FS" },
    { name: "Construction Plus", logo: "CP" },
    { name: "Infrastructure Co", logo: "IC" },
    { name: "Utility Services", logo: "US" },
    { name: "Development Group", logo: "DG" }
  ];

  return (
    <section id="clients" className="section-padding bg-muted/30">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted <span className="text-gradient-industrial">Clients</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Proud to partner with industry leaders across construction, telecommunications, 
            energy, and infrastructure sectors worldwide.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {clients.map((client, index) => (
            <div key={index} className="card-industrial p-6 text-center hover-lift group">
              {/* Logo Placeholder */}
              <div className="w-16 h-16 bg-gradient-industrial text-white rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="text-lg font-bold">{client.logo}</span>
              </div>
              {/* Client Name */}
              <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {client.name}
              </h4>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Active Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">95%</div>
            <div className="text-muted-foreground">Repeat Business</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Client Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Support</div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card-feature">
            <div className="mb-6">
              <div className="flex text-accent mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              <p className="text-foreground italic text-lg leading-relaxed">
                "Overseas delivered exceptional results on our complex urban pipeline project. 
                Their expertise in trenchless technology saved us significant time and costs."
              </p>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-industrial rounded-full flex items-center justify-center text-white font-bold mr-4">
                JM
              </div>
              <div>
                <div className="font-semibold">John Mitchell</div>
                <div className="text-sm text-muted-foreground">Project Director, Urban Development</div>
              </div>
            </div>
          </div>

          <div className="card-feature">
            <div className="mb-6">
              <div className="flex text-accent mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              <p className="text-foreground italic text-lg leading-relaxed">
                "Professional, reliable, and technically superior. Their drilling solutions 
                exceeded expectations and were delivered on schedule despite challenging conditions."
              </p>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-industrial rounded-full flex items-center justify-center text-white font-bold mr-4">
                SK
              </div>
              <div>
                <div className="font-semibold">Sarah Kim</div>
                <div className="text-sm text-muted-foreground">Operations Manager, TechCorp Solutions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;