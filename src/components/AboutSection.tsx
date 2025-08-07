import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Target, Shield } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Innovation",
      description: "Pushing the boundaries of what's possible with AI technology."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Collaboration",
      description: "Working closely with our clients to achieve their vision."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Integrity",
      description: "Building trust through transparent and ethical practices."
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Us</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn more about our journey, mission, and the team behind Cosmaya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary">
                Founded in 2021
              </Badge>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Founded in 2021, Cosmaya emerged from a simple yet powerful idea: to democratize access to generative AI technology and help businesses leverage its transformative potential.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We have extensive experience in building products and applications for enterprises and consumers. We understand what it takes to go from an idea to a product that works at scale.
              </p>
            </div>

            <Button size="lg" className="glow-on-hover">
              Meet Our Team
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Right Content - Team Image */}
          <div className="relative">
            <img 
              src="https://storage.googleapis.com/websiteimage/silhouette-confident-businesspeople.jpg" 
              alt="Cosmaya team"
              className="w-full h-auto rounded-lg shadow-card-custom"
            />
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-lg" />
          </div>
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="card-gradient glow-on-hover group cursor-pointer transition-all duration-300 hover:scale-105 text-center"
              >
                <CardContent className="pt-8 pb-8">
                  <div className="mb-4 flex justify-center">{value.icon}</div>
                  <h4 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;