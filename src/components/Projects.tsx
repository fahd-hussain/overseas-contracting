import { Button } from "@/components/ui/button";
import { MapPin, Calendar, ArrowRight, ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      location: "Tennessee",
      title: "Interstate Pipeline Installation",
      description: "Major highway pipeline installation using HDD technology to minimize traffic disruption.",
      year: "2023",
      type: "Pipeline",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=300&fit=crop"
    },
    {
      location: "San Antonio",
      title: "Urban Fiber Network Expansion",
      description: "City-wide fiber optic cable installation through challenging urban terrain.",
      year: "2023",
      type: "Fiber Optic",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop"
    },
    {
      location: "Pali, Rajasthan",
      title: "Water Pipeline Project",
      description: "Rural water distribution system installation across rocky terrain.",
      year: "2022",
      type: "Water Infrastructure",
      image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=500&h=300&fit=crop"
    },
    {
      location: "New York",
      title: "Metropolitan Utility Crossing",
      description: "Complex utility crossing beneath major metropolitan infrastructure.",
      year: "2023", 
      type: "Utility",
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=500&h=300&fit=crop"
    },
    {
      location: "New Delhi",
      title: "Metro Line Extension",
      description: "Underground utility installation supporting metro line infrastructure expansion.",
      year: "2022",
      type: "Infrastructure",
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=500&h=300&fit=crop"
    },
    {
      location: "Nashville",
      title: "Telecommunications Backbone",
      description: "High-capacity telecommunications infrastructure installation across the city.",
      year: "2023",
      type: "Telecommunications",
      image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=500&h=300&fit=crop"
    },
    {
      location: "Houston",
      title: "Energy Sector Pipeline",
      description: "Critical energy infrastructure installation using advanced directional drilling.",
      year: "2023",
      type: "Energy",
      image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=500&h=300&fit=crop"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Completed <span className="text-gradient-industrial">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing our global portfolio of successful drilling and installation projects 
            across diverse terrains and challenging environments.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="card-industrial overflow-hidden hover-lift group">
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.image} 
                  alt={`${project.title} in ${project.location}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {project.type}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Location & Year */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{project.location}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="text-sm">{project.year}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Action Button */}
                <Button 
                  variant="ghost" 
                  className="w-full justify-between text-primary hover:text-primary-hover hover:bg-primary/5"
                >
                  View Details
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="card-feature p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our growing list of satisfied clients across four countries. 
              Let us bring our expertise to your next drilling challenge.
            </p>
            <Button className="btn-industrial">
              Discuss Your Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;