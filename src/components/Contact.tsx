import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    project: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send the form data to a server
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "UAE Office",
      details: ["+971-XXX-XXXX", "+971-XXX-YYYY"],
      description: "24/7 Emergency Support Available"
    },
    {
      icon: Phone,
      title: "Saudi Arabia (KSA)",
      details: ["+966-XXX-XXXX", "+966-XXX-YYYY"],
      description: "Regional Operations Center"
    },
    {
      icon: Mail,
      title: "Email Support",
      details: ["info@bluediamondcontracting.com", "projects@overseas.com"],
      description: "Response within 2 hours"
    },
    {
      icon: MapPin,
      title: "Global Operations",
      details: ["India • USA • UAE • KSA"],
      description: "Multi-country service coverage"
    }
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-industrial">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Contact <span className="text-gradient-industrial">Us</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss your project? Our technical experts are standing by to provide 
            consultation and customized drilling solutions for your specific requirements.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-industrial p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Get a Quote</h3>
              <p className="text-muted-foreground">
                Fill out the form below and our team will get back to you with a detailed proposal.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Message Sent Successfully!</h4>
                <p className="text-muted-foreground">
                  We'll get back to you within 2 hours during business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="your.email@company.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company Name
                    </label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="project" className="block text-sm font-medium mb-2">
                    Project Type
                  </label>
                  <Input
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    className="w-full"
                    placeholder="Pipeline, Fiber Optic, HDD, etc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full"
                    placeholder="Please describe your project requirements, location, timeline, and any specific challenges..."
                  />
                </div>

                <Button type="submit" className="w-full btn-industrial">
                  <Send className="mr-2 h-4 w-4" />
                  Submit Quote Request
                </Button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <p className="text-muted-foreground">
                Multiple ways to reach our team across different time zones and regions.
              </p>
            </div>

            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="card-feature hover-lift">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-industrial rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2">{info.title}</h4>
                      <div className="space-y-1 mb-2">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-foreground font-medium">{detail}</p>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Business Hours */}
            <div className="card-feature">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <Clock className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Business Hours</h4>
                  <div className="space-y-1 text-sm">
                    <p className="text-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p className="text-foreground">Saturday: 9:00 AM - 4:00 PM</p>
                    <p className="text-foreground">Sunday: Emergency Support Only</p>
                    <p className="text-accent font-medium mt-2">24/7 Emergency Response Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;