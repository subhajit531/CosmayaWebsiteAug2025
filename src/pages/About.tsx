import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Users, Shield } from "lucide-react";
import { Link } from "react-router-dom";
const About = () => {
  const values = [{
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Innovation",
    description: "We constantly push the boundaries of what's possible with AI technology."
  }, {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Collaboration",
    description: "We work closely with our clients to understand their unique challenges."
  }, {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: "Integrity",
    description: "We're committed to ethical AI development and transparent business practices."
  }];
  const team = [{
    name: "Jinu Babu",
    role: "Founder, AI Architect & Engineer",
    image: "/lovable-uploads/4e5aee0c-402b-41fe-84cc-982c9a816e5a.png"
  }, {
    name: "Ajith Aravind",
    role: "AI Architect & Engineer",
    image: "/lovable-uploads/f6626e2c-e808-463e-9fc2-7d75c6a50f9b.png"
  }, {
    name: "Anoop Sekhar",
    role: "Engineering, AI Cloud Infrastructure and Security",
    image: "/lovable-uploads/455637f3-33e2-4244-ae3a-40fdcbaf258e.png"
  }, {
    name: "Subhajit Das",
    role: "AI powered Product Design & Engineering",
    image: "/lovable-uploads/e745568f-4826-41b3-bfc0-5719dc3731b1.png"
  }];
  return <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Header Section */}
        <section className="hero-gradient pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                About <span className="text-gradient">Cosmaya</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                With extensive experience in product development and digital transformation for global companies, we seek to actively shape the adoption of Generative AI.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">Founded in 2024, Cosmaya emerged from a simple yet powerful idea: to democratize access to generative AI technology and help businesses leverage its transformative potential.</p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                      <Lightbulb className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-primary">Our Vision</h3>
                      <p className="text-muted-foreground">
                        Our vision is to harness the power of AI to solve human problems.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-primary">Our Mission</h3>
                      <p className="text-muted-foreground">
                        We're on a mission to empower businesses to harness the transformative potential of generative AI. We believe that every organization should have access to cutting-edge AI tools and expertise to drive innovation and achieve their goals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img src="/lovable-uploads/ba1d765a-c930-4cd6-9bef-6d740d9d5178.png" alt="City skyline representing our growth and vision" className="w-full h-[500px] object-cover rounded-lg shadow-lg" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="text-gradient">Values</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => <Card key={index} className="card-gradient text-center">
                  <CardHeader>
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      {value.icon}
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="text-gradient">Team</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Meet the experts behind Cosmaya's innovative AI solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {team.map((member, index) => <Card key={index} className="card-gradient text-center glow-on-hover">
                  <CardContent className="pt-6">
                    {member.image !== "/placeholder.svg" ? <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                      </div> : <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>}
                    <h3 className="font-semibold text-lg mb-2">{member.name}</h3>
                    <p className="text-muted-foreground text-sm">{member.role}</p>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 hero-gradient">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how Cosmaya can help you achieve your AI goals and transform your business with cutting-edge technology.
            </p>
            <Link to="/contact">
              <Button size="lg" className="glow-on-hover text-white hover:text-white px-8 py-6">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default About;