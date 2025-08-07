// Import necessary components from shadcn/ui and icons from lucide-react
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
// Import project images from the assets folder
import tramImage from "@/assets/tram1.png";
import sagesparkImage from "@/assets/sagespark.jpg";
import revizrImage from "@/assets/revizr.png";
import evwizImage from "@/assets/evwiz1.png";

/**
 * WorkSection component displays a portfolio of projects in a carousel.
 * It showcases the company's work with titles, descriptions, tags, and images.
 */
const WorkSection = () => {
  // Array of project objects with detailed case study information
  const projects = [
    {
      title: "SageSpark",
      category: "AI SaaS",
      description: "SageSpark is an AI-powered venture-building platform that uses multi-agent systems to guide entrepreneurs from ideation to investment-readiness. It utilizes best practices in innovation and venture creation to provide strategic guidance, creative input, and actionable recommendations for successful venture development.",
      keyFeatures: [
        "Multi-agent AI frameworks",
        "Proprietary conversational interface", 
        "Structured idea development workflow",
        "Intelligent automation and expert ratings"
      ],
      technologies: "Next.js, LangGraph, Google Cloud, NoSQL",
      impact: "Reduced concept creation time by 15% and increased evaluation of alternative ideas and solutions by 2X",
      image: "/lovable-uploads/0b833ffe-261b-4065-80de-ab0c1f660ea9.png"
    },
    {
      title: "Revizr.ai",
      category: "AI Consumer Applications",
      description: "Revizr.ai transforms exam preparation through personalized, AI-driven learning experiences. The platform supports NCERT-aligned practice material and offers deep analytics to help students understand performance trends and improve outcomes.",
      keyFeatures: [
        "Intelligent scoring engine",
        "Real-time performance analytics",
        "Personalized learning paths", 
        "Automated test scheduling and insights"
      ],
      technologies: "Next.js, GPT-4.0, Gemini 2.5 Pro, Google Cloud, NoSQL",
      impact: "Reduced academic department costs by 10% and improved student scoring accuracy by 35%",
      image: "/lovable-uploads/354770ef-309e-4700-953a-8738e690670c.png"
    },
    {
      title: "TRAM Global Inc",
      category: "Climate Tech",
      description: "TRAM is a carbon footprint tracking platform that empowers users to make sustainable transportation decisions. It visualizes carbon impact and provides AI-powered insights to reduce environmental impact through greener travel choices.",
      keyFeatures: [
        "Real-time carbon footprint tracking",
        "Intelligent carbon impact calculations",
        "Offset calculation with progress tracking",
        "AI-based eco-friendly transport suggestions"
      ],
      technologies: "React Native, Swift, NoSQL, Google Cloud, ML",
      impact: "Enabled users to reduce carbon consumption by 10% and increased eco-conscious decisions by 25%",
      image: "/lovable-uploads/d1663c88-3fd9-41a3-be19-c36ead73efde.png"
    },
    {
      title: "Orpheus",
      category: "AI SaaS",
      description: "Orpheus modernizes hiring with AI-powered candidate evaluation and workflow automation. The platform enhances screening fairness, reduces hiring time, and boosts the quality of recruitment decisions with agentic recruitment workflows.",
      keyFeatures: [
        "AI-based candidate screening",
        "Automated interview scheduling",
        "Real-time analytics dashboards",
        "Bias-reduced screening workflows"
      ],
      technologies: "React, GPT-3.5, NoSQL",
      impact: "Reduced hiring costs by 60% and improved candidate evaluation quality by 35%",
      image: "/lovable-uploads/d5cb9da8-775a-4c77-acf6-8f1bf82c070d.png"
    },
    {
      title: "paveURpath",
      category: "AI Consumer Application",
      description: "paveURpath simplifies the complex immigration process with AI-powered guidance, document management, and timeline tracking. The platform provides personalized assistance throughout the permanent residency application journey.",
      keyFeatures: [
        "Personalized immigration roadmaps",
        "Document management system",
        "Application timeline tracking",
        "Expert consultation integration"
      ],
      technologies: "Next.js, GPT-4",
      impact: "Improved process efficiency by 15% and enhanced overall scheduling satisfaction by 100%",
      image: "/lovable-uploads/c826fe61-94d0-4b5e-85f8-581b5e9b7bf2.png"
    },
    {
      title: "evWIZ",
      category: "Sustainable Mobility",
      description: "evWIZ simplifies the EV ownership journey with AI-driven insights. From personalized vehicle recommendations to smart charging optimization, the platform enhances EV adoption and cost savings through predictive analytics.",
      keyFeatures: [
        "EV recommendation engine",
        "Smart charging optimization",
        "Cost-saving analysis tools",
        "Charging station route planner"
      ],
      technologies: "Next.js, GPT-4",
      impact: "Accelerated EV purchase decisions and improved customer satisfaction by 35%",
      image: "/lovable-uploads/3f7fb2f0-e4d7-4d89-ad31-0c4c45f6ada9.png"
    }
  ];

  return (
    <section id="work" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <Badge variant="outline" className="mb-4 text-sm font-lato">Case Studies</Badge>
          <h2 className="text-5xl md:text-6xl font-bold font-lato mb-6 text-white">
            Explore some of our AI Innovations<br />
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-lato">
            See how AI can solve problems, create efficiences and lead to new products.
          </p>
        </div>

        {/* Full-screen Case Study Carousel */}
        <div className="mb-12">
          <Carousel className="w-full">
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem key={index}>
                  <div className="min-h-[80vh] flex items-center justify-center px-4">
                    <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
                      {/* Project Image */}
                      <div className="relative group">
                        <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-muted/10">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 p-4"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
                        </div>
                      </div>
                      
                      {/* Project Content */}
                      <div className="space-y-8">
                        {/* Company Logo/Name */}
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                            <div className="w-4 h-4 rounded-full bg-primary" />
                          </div>
                          <h3 className="text-2xl font-bold text-white font-lato">{project.title}</h3>
                        </div>
                        
                        {/* Category */}
                        <div className="mb-6">
                          <Badge className="bg-muted text-muted-foreground px-4 py-2 rounded-full text-sm font-medium">
                            {project.category}
                          </Badge>
                        </div>
                        
                        {/* Description */}
                        <div className="mb-6">
                          <p className="text-muted-foreground font-lato leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                        
                        {/* Key Features */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-3 font-lato">Key Features:</h4>
                          <ul className="space-y-2">
                            {project.keyFeatures.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                                <span className="text-muted-foreground font-lato">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {/* Technologies */}
                        <div className="mb-6">
                          <span className="text-lg font-semibold text-white font-lato">Technologies Used: </span>
                          <span className="text-muted-foreground font-lato">{project.technologies}</span>
                        </div>
                        
                        {/* Impact */}
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3 font-lato">Impact:</h4>
                          <p className="text-muted-foreground font-lato">{project.impact}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Navigation Controls */}
            <div className="flex justify-center mt-12 gap-4">
              <CarouselPrevious className="static translate-y-0 glow-on-hover bg-card/50 border-primary/20 hover:bg-primary/10" />
              <CarouselNext className="static translate-y-0 glow-on-hover bg-card/50 border-primary/20 hover:bg-primary/10" />
            </div>
            
          </Carousel>
        </div>

        {/* Call-to-Action */}
        <div className="text-center">
          <Button size="lg" className="glow-on-hover px-8 py-6 font-lato" asChild>
            <Link to="/work" className="flex items-center">
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

// Export the component for use in other parts of the application.
export default WorkSection;