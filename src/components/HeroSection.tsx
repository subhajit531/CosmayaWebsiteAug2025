import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
const HeroSection = () => {
  return <section id="home" className="hero-gradient min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-pulse-glow">
            <Sparkles className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium text-primary">Generative AI Studio</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-float">
            <span className="text-gradient font-bold">COSMAYA</span> is a{" "}
            <br className="hidden md:block" />
            <span className="font-bold">Generative AI Studio</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            We build Gen AI products and applications for startups and enterprises.
            Transform your ideas into powerful AI solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="glow-on-hover group px-8 py-6 text-lg text-white hover:text-white w-60" onClick={() => window.location.href = '/services'}>
              Explore Our Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-primary/20 hover:border-primary/40 hover:bg-primary/10 w-60" onClick={() => window.location.href = '/work'}>
              View Our Work
            </Button>
          </div>

          {/* Stats or additional info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">AI Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2024</div>
              <div className="text-muted-foreground">Founded</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;