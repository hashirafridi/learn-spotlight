import { Card } from "@/components/ui/card";

const SchoolStats = () => {
  const stats = [
    {
      number: "98%",
      label: "Graduation Rate",
      description: "Students successfully completing their programs",
      color: "success"
    },
    {
      number: "2,500+",
      label: "Active Students",
      description: "Enrolled across all programs and grades",
      color: "primary"
    },
    {
      number: "150+",
      label: "Expert Faculty",
      description: "Dedicated educators with advanced qualifications",
      color: "accent"
    },
    {
      number: "25",
      label: "Years Excellence",
      description: "Serving our community with distinction",
      color: "warning"
    }
  ];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Numbers that reflect our commitment to educational excellence and student success
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="p-8 text-center hover:shadow-hover transition-smooth bg-gradient-card border-0 animate-slide-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-5xl font-bold mb-3 ${
                stat.color === 'success' ? 'text-success' :
                stat.color === 'primary' ? 'text-primary' :
                stat.color === 'accent' ? 'text-accent' :
                'text-warning'
              } group-hover:scale-110 transition-smooth`}>
                {stat.number}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {stat.label}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {stat.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolStats;