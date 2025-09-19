import { Button } from "@/components/ui/button";
import { Settings, Truck, Search, Zap, Pickaxe, Container, Compass, Wind } from "lucide-react";

const SupportEquipment = () => {
  const equipment = [
    {
      name: "JCB 3DX Extra",
      icon: Pickaxe,
      category: "Excavation & Support",
      description: "Heavy-duty excavator for site preparation, trenching, and material handling operations."
    },
    {
      name: "Mud Mixing Systems",
      icon: Settings,
      category: "Drilling Support",
      description: "Honda-powered mud mixing and circulation systems for optimal drilling fluid management."
    },
    {
      name: "Solwet Pipe Jointing",
      icon: Container,
      category: "Installation Equipment",
      description: "Professional pipe jointing and welding systems for secure pipeline connections."
    },
    {
      name: "Subsite TK Locating System",
      icon: Compass,
      category: "Navigation & Tracking",
      description: "Advanced tracking and locating technology for precise underground navigation."
    },
    {
      name: "Mag-6 Locating System",
      icon: Search,
      category: "Detection & Survey",
      description: "Magnetic locating system for accurate detection of underground utilities and obstacles."
    },
    {
      name: "Vac System",
      icon: Wind,
      category: "Excavation Support",
      description: "Vacuum excavation system for safe utility exposure and precision digging operations."
    },
    {
      name: "Kubota Mini Excavator",
      icon: Truck,
      category: "Compact Operations",
      description: "Compact excavator for confined spaces and precision excavation work."
    },
    {
      name: "Camline Dump Trailer",
      icon: Container,
      category: "Material Transport",
      description: "Heavy-duty dump trailer for efficient material transport and site logistics."
    }
  ];

  return (
    <section id="support" className="section-padding bg-muted/30">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Support <span className="text-gradient-industrial">Equipment</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive auxiliary equipment fleet designed to support and enhance 
            every aspect of your drilling and installation operations.
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="card-feature hover-lift group">
                {/* Icon & Category */}
                <div className="mb-4">
                  <div className="w-14 h-14 bg-gradient-industrial rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                {/* Equipment Name */}
                <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Status */}
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    Available
                  </span>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary-hover">
                    Learn More
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Highlight */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-accent-foreground" />
            </div>
            <h4 className="text-xl font-bold mb-2">Advanced Technology</h4>
            <p className="text-muted-foreground">
              State-of-the-art equipment with the latest technological innovations for superior performance.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="h-8 w-8 text-accent-foreground" />
            </div>
            <h4 className="text-xl font-bold mb-2">Complete Integration</h4>
            <p className="text-muted-foreground">
              Seamlessly integrated support systems that work together for maximum efficiency.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-accent-foreground" />
            </div>
            <h4 className="text-xl font-bold mb-2">Full Mobility</h4>
            <p className="text-muted-foreground">
              Mobile and transportable equipment ready for deployment anywhere, anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportEquipment;