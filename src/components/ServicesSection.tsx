import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Target, Zap, ArrowRight } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <Brain className="h-16 w-16 text-primary" />,
      title: "AI Innovation and Transformation",
      description: "Start your AI journey, identify contextualised use cases and define your strategy."
    },
    {
      icon: <Target className="h-16 w-16 text-primary" />,
      title: "Idea to MVP",
      description: "From the Idea we build a rapid MVP that you can take to your customers."
    },
    {
      icon: <Zap className="h-16 w-16 text-primary" />,
      title: "MVP to Awesome Product",
      description: "We take your MVP to next level with new features, design and engineering."
    }
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What we <span className="text-gradient">do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We specialize in transforming ideas into powerful AI-driven solutions that drive business growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="card-gradient glow-on-hover group cursor-pointer transition-all duration-300 hover:scale-105"
            >
              <CardHeader className="text-center pb-4">
                <div className="mb-6 flex justify-center">{service.icon}</div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="glow-on-hover px-8 py-6 text-white hover:text-white"
            onClick={() => window.location.href = '/services'}
          >
            View Our Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;