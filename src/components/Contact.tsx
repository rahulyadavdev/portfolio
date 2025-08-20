import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "rahulyadav83rahul@gmail.com",
      href: "mailto:rahulyadav83rahul@gmail.com",
      color: "text-primary"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8307528836",
      href: "tel:+918307528836",
      color: "text-accent"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View Profile",
      href: "https://github.com",
      color: "text-primary"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect",
      href: "https://linkedin.com",
      color: "text-accent"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on exciting projects or discuss opportunities
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-card">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl flex items-center justify-center gap-3">
                <Send className="h-6 w-6 text-primary" />
                Get In Touch
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon;
                  return (
                    <a
                      key={index}
                      href={method.href}
                      target={method.href.startsWith('http') ? "_blank" : undefined}
                      rel={method.href.startsWith('http') ? "noopener noreferrer" : undefined}
                      className="block"
                    >
                      <Card className="bg-secondary/50 hover:bg-secondary transition-all duration-300 hover:scale-105 hover:shadow-glow border-border/50">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full bg-background ${method.color}`}>
                              <IconComponent className="h-6 w-6" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">
                                {method.label}
                              </h3>
                              <p className="text-muted-foreground">
                                {method.value}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  );
                })}
              </div>
              
              <div className="mt-8 text-center">
                <div className="bg-gradient-secondary rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    Open to Opportunities
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Currently seeking internship and entry-level positions in full-stack development. 
                    Passionate about working with modern technologies and contributing to innovative projects.
                  </p>
                  <Button 
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    onClick={() => window.open("mailto:rahulyadav83rahul@gmail.com?subject=Opportunity Discussion", "_blank")}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;