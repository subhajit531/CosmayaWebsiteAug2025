import { Separator } from "@/components/ui/separator";
import { Heart } from "lucide-react";
const Footer = () => {
  const links = {
    services: [{
      name: "AI Adoption",
      href: "#"
    }, {
      name: "MVP Development",
      href: "#"
    }, {
      name: "Awesome Product Development",
      href: "#"
    }],
    company: [{
      name: "About Us",
      href: "/about"
    }, {
      name: "Our Work",
      href: "/work"
    }, {
      name: "Contact",
      href: "/contact"
    }]
  };
  return <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <img src="/lovable-uploads/3bc697e2-f8c6-4acc-b866-722479bdad4a.png" alt="Cosmaya Logo" className="h-8 w-8 mr-3" />
              <div className="text-2xl font-bold text-gradient">
                COSMAYA
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              A Generative AI Studio building innovative products and applications for startups and enterprises.
            </p>
            <p className="text-muted-foreground text-sm">Founded in 2024</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {links.services.map(link => <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {links.company.map(link => <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2024 Cosmaya. All rights reserved.
          </p>
          <div className="flex items-center text-muted-foreground text-sm">
            <span>Made with</span>
            <Heart className="h-4 w-4 mx-1 text-red-500 fill-current" />
            <span>by the Cosmaya team</span>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;