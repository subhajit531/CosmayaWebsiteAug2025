import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Mail, Phone, Clock, Copy, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
      toast({
        title: "Copied!",
        description: `${type === 'email' ? 'Email' : 'Phone number'} copied to clipboard`,
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const openEmailApp = () => {
    window.location.href = 'mailto:jinu@cosmaya.co.in';
  };

  const callNow = () => {
    window.location.href = 'tel:+919446339333';
  };

  const scheduleConsultation = () => {
    const subject = "Schedule Consultation Request";
    const body = `Hi Jinu,

I'd like to schedule a consultation to discuss my project.

Project details:
- Industry/Domain:
- Project scope:
- Timeline:
- Budget range:

Preferred meeting time:

Best regards`;
    window.location.href = `mailto:jinu@cosmaya.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const bookDiscoveryCall = () => {
    const subject = "Book Discovery Call Request";
    const body = `Hi Jinu,

I'd like to book a discovery call to explore my project idea.

Brief project description:

Preferred call time:

Phone number: +91 944 633 9333

Best regards`;
    window.location.href = `mailto:jinu@cosmaya.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen hero-gradient">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Let's <span className="text-gradient">Talk</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your ideas into reality with AI? Get in touch with us and let's
            discuss how Cosmaya can help your business grow.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <Card className="card-gradient glow-on-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-gradient">Email Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-medium">jinu@cosmaya.co.in</p>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('jinu@cosmaya.co.in', 'email')}
                  className="w-full"
                >
                  {copiedEmail ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Email
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={openEmailApp}
                  className="w-full text-muted-foreground"
                >
                  Open Email App
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Phone */}
          <Card className="card-gradient glow-on-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-gradient">Call Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-medium">+91 944 633 9333</p>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('+91 944 633 9333', 'phone')}
                  className="w-full"
                >
                  {copiedPhone ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Number
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={callNow}
                  className="w-full text-muted-foreground"
                >
                  Call Now
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card className="card-gradient glow-on-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-gradient">Business Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Monday - Friday</p>
                <p className="font-medium">9:00 AM - 6:00 PM IST</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Weekend</p>
                <p className="font-medium">Available on request</p>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Timezone: India Standard Time
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Get Started Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you have a specific project in mind or just want to explore possibilities, we're here to help.
            Choose the best way to connect with us.
          </p>
        </div>

        {/* Consultation Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Schedule Consultation */}
          <Card className="card-gradient glow-on-hover">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-gradient">Schedule a Consultation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-muted-foreground">
                Book a detailed consultation to discuss your project requirements, timeline, and how we can
                bring your vision to life.
              </p>
              <ul className="space-y-2 text-sm">
                <li>• 45-60 minute session</li>
                <li>• Project roadmap discussion</li>
                <li>• Technical feasibility review</li>
                <li>• Custom solution recommendations</li>
              </ul>
              <Button
                onClick={scheduleConsultation}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                Schedule Now
              </Button>
            </CardContent>
          </Card>

          {/* Book Discovery Call */}
          <Card className="card-gradient glow-on-hover">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-gradient">Book Discovery Call</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-muted-foreground">
                Start with a quick discovery call to explore your ideas and understand how Cosmaya can help you
                achieve your goals.
              </p>
              <ul className="space-y-2 text-sm">
                <li>• 15-30 minute call</li>
                <li>• Initial idea exploration</li>
                <li>• Service overview</li>
                <li>• Next steps planning</li>
              </ul>
              <Button
                onClick={bookDiscoveryCall}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Book Call
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          All consultations and discovery calls are complimentary. We'll get back to you within 24 hours to confirm your session.
        </p>
      </div>
    </div>
  );
};

export default Contact;