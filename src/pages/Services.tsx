import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Target, Zap, ArrowRight, Search, Palette, Code, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: <Brain className="h-12 w-12 text-primary" />,
      title: "AI Innovation and Transformation",
      description: "Whether you have just started your AI journey or want to align your organisation with the rapidly evolving technology, COSMAYA has contextualised solutions for your needs.",
      features: [
        "Executive and staff specific workshops to build AI awareness and competency of your teams",
        "Identification of strategic and tactical use cases that are suitable for your business",
        "Contextualised Initiatives to help your organisation adopt AI"
      ],
      image: "/lovable-uploads/cd68d6f4-d638-487e-b000-8497a08b8842.png"
    },
    {
      icon: <Target className="h-12 w-12 text-primary" />,
      title: "Idea to MVP",
      description: "With COSMAYA’s capabilities in design and engineering, you can turn ideas and concepts into functional MVPs while benefiting from the power of AI tools.",
      features: [
        "Refinement of AI Concepts into actionable designs",
        "Development of High Fidelity prototype applications",
        "Rapid launch and iteration of MVPs for real-world validation"
      ],
      image: "/lovable-uploads/8b9616e3-a4e1-41cc-a479-2a1305d3fe79.png"
    },
    {
      icon: <Zap className="h-12 w-12 text-primary" />,
      title: "MVP to Awesome Product",
      description: "We take your MVP to the next level with enhanced features, refined design, robust engineering and top notch security.",
      features: [
        "Enhancement of MVP with advanced features and functionality",
        "User centered design",
        "Top-notch security and engineering for a production-ready product"
      ],
      image: "/lovable-uploads/47683541-cf61-46d9-912d-dc37b2e45d5b.png"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Header Section */}
        <section className="hero-gradient pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Our <span className="text-gradient">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Discover how Cosmaya's generative AI solutions can transform your business with cutting-edge technology and innovative approaches.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="space-y-24">
              {services.map((service, index) => (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div className="flex items-center mb-6">
                      <div className="bg-primary/10 p-3 rounded-full mr-4">
                        {service.icon}
                      </div>
                      <h2 className="text-3xl font-bold">{service.title}</h2>
                    </div>
                    
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      <h3 className="text-lg font-semibold text-primary">Key Features:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Image */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="relative">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient">Approach</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
              Our approach is designed to help you achieve your business goals effectively and efficiently.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Discovery</h3>
                <p className="text-muted-foreground text-sm">
                  We begin by understanding your business goals, target audience, and technical requirements to create a complete context for your AI solution.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Design</h3>
                <p className="text-muted-foreground text-sm">
                  Our team creates detailed wireframes and prototypes, focusing on intuitive user experiences. AI tools are utilised for rapid prototyping.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Development</h3>
                <p className="text-muted-foreground text-sm">
                  We build the solution using agile methodologies. AI powered engineering enables rapid and efficient development.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Launch</h3>
                <p className="text-muted-foreground text-sm">
                  We manage the deployment process with rigorous testing and optimization, ensuring your solution performs reliably at scale.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Launch Roadmap */}
        <section className="py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Product Launch <span className="text-gradient">Roadmap</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
              Our proven process to take your product from concept to successful launch
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <Card className="card-gradient">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Discovery</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li>• User research & market insights</li>
                    <li>• Define project scope</li>
                    <li>• Tech stack recommendations</li>
                    <li>• Risk assessment</li>
                    <li>• Timeline planning</li>
                  </ul>
                  <div className="mt-4 text-xs text-primary font-semibold">
                    Duration: 1-2 weeks
                  </div>
                </CardContent>
              </Card>

              <Card className="card-gradient">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Alpha Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li>• Core feature development</li>
                    <li>• Basic UI/UX implementation</li>
                    <li>• Internal testing & validation</li>
                    <li>• Performance optimization</li>
                    <li>• Security implementation</li>
                  </ul>
                  <div className="mt-4 text-xs text-primary font-semibold">
                    Duration: 4-6 weeks
                  </div>
                </CardContent>
              </Card>

              <Card className="card-gradient">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Beta & Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li>• Beta user testing</li>
                    <li>• Feedback integration</li>
                    <li>• Performance tuning</li>
                    <li>• Bug fixes & improvements</li>
                    <li>• Final quality assurance</li>
                  </ul>
                  <div className="mt-4 text-xs text-primary font-semibold">
                    Duration: 2-3 weeks
                  </div>
                </CardContent>
              </Card>

              <Card className="card-gradient">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Production Launch</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li>• Production deployment</li>
                    <li>• Monitoring & analytics</li>
                    <li>• User onboarding</li>
                    <li>• Support documentation</li>
                    <li>• Ongoing maintenance</li>
                  </ul>
                  <div className="mt-4 text-xs text-primary font-semibold">
                    Duration: 1 week
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 hero-gradient">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact our team to discuss how our AI solutions can help your business grow and transform your ideas into reality.
            </p>
            <Link to="/contact">
              <Button size="lg" className="glow-on-hover text-white hover:text-white px-8 py-6">
                Start Your AI Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;