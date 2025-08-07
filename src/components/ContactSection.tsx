import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, MessageCircle, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 hero-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Ready to Transform Your Business with{" "}
            <span className="text-gradient">AI?</span>
          </h2>

          {/* CTA Card */}
          <Card className="card-gradient glow-on-hover max-w-2xl mx-auto mb-12">
            <CardHeader>
              <CardTitle className="text-2xl mb-2">Start Your AI Journey Today</CardTitle>
              <p className="text-muted-foreground">
                Get in touch with our team to explore possibilities and turn your vision into reality.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <Link to="/contact">
                  <Button size="lg" className="glow-on-hover group px-8 py-6 text-white hover:text-white">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Let's Talk
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;