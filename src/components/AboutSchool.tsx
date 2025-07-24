import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, Globe } from "lucide-react";

const AboutSchool = () => {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Academic Excellence",
      description: "Comprehensive curriculum designed to challenge and inspire students across all grade levels and subject areas."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Faculty",
      description: "Dedicated educators with advanced degrees and years of experience in their respective fields."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Achievement Focus",
      description: "Proven track record of student success in academics, athletics, arts, and community leadership."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Perspective",
      description: "International programs and cultural exchange opportunities that prepare students for a connected world."
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About Our School
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                For over 25 years, our institution has been a beacon of educational excellence, 
                nurturing young minds and preparing them for the challenges of tomorrow. We believe 
                in the power of holistic education that develops not just academic prowess, but 
                character, creativity, and critical thinking.
              </p>
              <p>
                Our state-of-the-art facilities, combined with innovative teaching methodologies 
                and a supportive learning environment, create the perfect foundation for student 
                success. We are committed to fostering a community where every student can discover 
                their potential and pursue their passions.
              </p>
              <p>
                From early childhood education through high school graduation, we provide a 
                seamless educational journey that prepares students for higher education and 
                meaningful careers while instilling values of integrity, compassion, and 
                global citizenship.
              </p>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-hero hover:opacity-90 transition-smooth">
                Learn More About Us
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth">
                Schedule a Tour
              </Button>
            </div>
          </div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-card transition-smooth bg-gradient-card border-0 animate-slide-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-primary mb-4 group-hover:text-accent transition-smooth">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSchool;