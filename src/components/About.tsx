import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, MapPin } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A dedicated developer passionate about creating efficient and scalable web solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-primary/20 mr-4">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Education</h3>
                  <Badge variant="secondary" className="mt-1">Current</Badge>
                </div>
              </div>
              <h4 className="text-lg font-medium text-primary mb-2">
                Bachelor of Computer Applications
              </h4>
              <p className="text-muted-foreground mb-2">
                Panipat Institute of Engineering and Technology
              </p>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                Panipat, Haryana
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-accent/20 mr-4">
                  <Briefcase className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Experience</h3>
                  <Badge variant="outline" className="mt-1 border-accent text-accent">Internship</Badge>
                </div>
              </div>
              <h4 className="text-lg font-medium text-accent mb-2">
                MERN Stack Developer Intern
              </h4>
              <p className="text-muted-foreground mb-2">
                DNK Media
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                SIYADNK SOFTWARE PRIVATE LIMITED
              </p>
              <p className="text-sm text-muted-foreground">
                Gained hands-on experience in full-stack development using MongoDB, Express.js, React, and Node.js. 
                Worked on real-world projects and enhanced skills in modern web development practices.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-12 text-center max-w-4xl mx-auto">
          <Card className="bg-card/30 backdrop-blur-sm border-border/50">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate developer who loves turning ideas into reality through code. 
                With a strong foundation in the MERN stack and cloud technologies, I enjoy building 
                scalable web applications that solve real-world problems. Always eager to learn new 
                technologies and take on challenging projects.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;