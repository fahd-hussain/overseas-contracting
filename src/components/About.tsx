import { Award, Users, Clock, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Award,
      title: "Mission",
      description: "Delivering excellence in trenchless technology solutions with innovative drilling techniques and uncompromising quality standards."
    },
    {
      icon: Clock,
      title: "Experience", 
      description: "Over 30 years of proven expertise since 1990, establishing ourselves as industry leaders in specialized drilling operations."
    },
    {
      icon: Users,
      title: "Reliability",
      description: "Building long-term partnerships through consistent project delivery, client satisfaction, and 24/7 technical support."
    },
    {
      icon: Target,
      title: "Quality Focus",
      description: "Commitment to precision in every project, from pipeline installations to optical fiber networks and HDD operations."
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient-industrial">Overseas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Established in 1990, Overseas has been at the forefront of trenchless technology 
            and specialized drilling solutions for over three decades.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <span className="inline-block bg-gradient-industrial text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Since 1990 • 30+ Years of Excellence
              </span>
              <h3 className="text-3xl font-bold mb-6">
                Leading the Industry in Trenchless Solutions
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our comprehensive services include pipeline installations, optical fiber cable work, 
                and horizontal directional drilling (HDD) across diverse terrains and challenging environments.
              </p>
              <p className="text-lg text-muted-foreground">
                We focus on client satisfaction, quality delivery, and building long-term relationships 
                that drive success for both our partners and their projects.
              </p>
            </div>

            {/* Key Services */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground font-medium">Pipeline Installation & Maintenance</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground font-medium">Optical Fiber Cable Networks</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground font-medium">Horizontal Directional Drilling (HDD)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground font-medium">Rock Drilling & Microtunneling</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="card-industrial p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">1990</div>
              <div className="text-muted-foreground">Established</div>
            </div>
            <div className="card-industrial p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">4</div>
              <div className="text-muted-foreground">Countries</div>
            </div>
            <div className="card-industrial p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Projects</div>
            </div>
            <div className="card-industrial p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <div key={index} className="card-feature text-center hover-lift">
                <div className="w-16 h-16 bg-gradient-industrial rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-foreground">{highlight.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;