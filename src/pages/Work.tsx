import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle } from "lucide-react";
const Work = () => {
  const projects = [{
    title: "SageSpark",
    category: "AI SaaS",
    description: "SageSpark is an AI-powered venture-building platform that uses multi-agent systems to guide entrepreneurs from ideation to investment-readiness. It utilizes best practices in innovation and venture creation to provide strategic guidance, creative input, and actionable recommendations for successful venture development.",
    keyFeatures: ["Multi-agent AI frameworks", "Proprietary conversational interface", "Structured idea development workflow", "Intelligent automation and expert ratings"],
    technologiesUsed: ["Next.js", "LangGraph", "Google Cloud", "NoSQL"],
    impact: "Reduced concept creation time by 15% and increased evaluation of alternative ideas and solutions by 2X.",
    image: "/lovable-uploads/0b833ffe-261b-4065-80de-ab0c1f660ea9.png"
  }, {
    title: "Revizr.ai",
    category: "AI Consumer Applications",
    description: "Revizr.ai transforms exam preparation through personalized, AI-driven learning experiences. The platform supports NCERT-aligned practice material and offers deep analytics to help students understand performance trends and improve outcomes.",
    keyFeatures: ["Intelligent scoring engine", "Real-time performance analytics", "Personalized learning paths", "Automated test scheduling and insights"],
    technologiesUsed: ["Next.js", "GPT-4.0", "Gemini 2.5 Pro", "Google Cloud", "NoSQL"],
    impact: "Reduced academic department costs by 10% and improved student scoring accuracy by 35%.",
    image: "/lovable-uploads/354770ef-309e-4700-953a-8738e690670c.png"
  }, {
    title: "TRAM Global Inc",
    category: "Climate Tech",
    description: "TRAM is a carbon footprint tracking platform that empowers users to make sustainable transportation decisions. It visualizes carbon impact and provides AI-powered insights to reduce environmental impact through greener travel choices.",
    keyFeatures: ["Real-time carbon footprint tracking", "Intelligent carbon impact calculations", "Offset calculation with progress tracking", "AI-based eco-friendly transport suggestions"],
    technologiesUsed: ["React Native", "Swift", "NoSQL", "Google Cloud", "ML"],
    impact: "Enabled users to reduce carbon consumption by 10% and increased eco-conscious decisions by 25%.",
    image: "/lovable-uploads/d1663c88-3fd9-41a3-be19-c36ead73efde.png"
  }, {
    title: "Orpheus",
    category: "AI SaaS",
    description: "Orpheus modernizes hiring with AI-powered candidate evaluation and workflow automation. The platform enhances screening fairness, reduces hiring time, and boosts the quality of recruitment decisions with agentic recruitment workflows.",
    keyFeatures: ["AI-based candidate screening", "Automated interview scheduling", "Real-time analytics dashboards", "Bias-reduced screening workflows"],
    technologiesUsed: ["React", "GPT-3.5", "NoSQL"],
    impact: "Reduced hiring costs by 60% and improved candidate evaluation quality by 35%.",
    image: "/lovable-uploads/d5cb9da8-775a-4c77-acf6-8f1bf82c070d.png"
  }, {
    title: "paveURpath",
    category: "AI Consumer Application",
    description: "paveURpath simplifies the complex immigration process with AI-powered guidance, document management, and timeline tracking. The platform provides personalized assistance throughout the permanent residency application journey.",
    keyFeatures: ["Personalized immigration roadmaps", "Document management system", "Application timeline tracking", "Expert consultation integration"],
    technologiesUsed: ["Next.js", "GPT-4"],
    impact: "Improved process efficiency by 15% and enhanced overall scheduling satisfaction by 100%.",
    image: "/lovable-uploads/c826fe61-94d0-4b5e-85f8-581b5e9b7bf2.png"
  }, {
    title: "evWIZ",
    category: "Sustainable Mobility",
    description: "evWIZ simplifies the EV ownership journey with AI-driven insights. From personalized vehicle recommendations to smart charging optimization, the platform enhances EV adoption and cost savings through predictive analytics.",
    keyFeatures: ["EV recommendation engine", "Smart charging optimization", "Cost-saving analysis tools", "Charging station route planner"],
    technologiesUsed: ["Next.js", "GPT-4"],
    impact: "Accelerated EV purchase decisions and improved customer satisfaction by 35%.",
    image: "/lovable-uploads/3f7fb2f0-e4d7-4d89-ad31-0c4c45f6ada9.png"
  }];
  return <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Our <span className="text-gradient">Work</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Discover how we have helped startups transform ideas into successful MVPs and
                scale them into thriving businesses with cutting-edge AI solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {projects.map((project, index) => (
                <Card key={index} className="overflow-hidden bg-background/50 border-border/50 backdrop-blur-sm">
                  <div className="flex items-stretch p-4 sm:p-6 lg:p-8">
                    <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-stretch">
                      {/* Project Image */}
                      <div className="relative group flex items-center justify-center">
                        <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-muted/10 w-full">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 p-4"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
                        </div>
                      </div>
                      
                      {/* Project Content */}
                      <div className="space-y-6">
                        {/* Company Logo/Name */}
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-black" />
                          </div>
                          <h3 className="text-lg sm:text-xl font-semibold text-white font-lato">{project.title}</h3>
                        </div>
                        
                        {/* Category Badge */}
                        <div className="flex flex-wrap gap-2">
                          <Badge 
                            variant="secondary" 
                            className="text-xs bg-gray-800 text-gray-300 hover:bg-gray-700 font-lato border-gray-700"
                          >
                            {project.category}
                          </Badge>
                        </div>
                        
                        {/* Description */}
                        <p className="text-sm sm:text-base text-gray-300 font-lato leading-relaxed">
                          {project.description}
                        </p>
                        
                        {/* Key Features */}
                        <div>
                          <h4 className="text-sm sm:text-base font-medium text-white mb-3 font-lato">Key Features :</h4>
                          <ul className="space-y-2">
                            {project.keyFeatures.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                                <span className="text-gray-300 font-lato text-xs sm:text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies Used */}
                        <div>
                          <h4 className="text-sm sm:text-base font-medium text-white mb-3 font-lato">Technologies Used :</h4>
                          <p className="text-gray-300 font-lato text-xs sm:text-sm">{project.technologiesUsed.join(", ")}</p>
                        </div>

                        {/* Impact */}
                        <div>
                          <h4 className="text-sm sm:text-base font-medium text-white mb-3 font-lato">Impact :</h4>
                          <p className="text-gray-300 font-lato text-xs sm:text-sm">{project.impact}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default Work;