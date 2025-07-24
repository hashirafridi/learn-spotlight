import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users } from "lucide-react";

const Announcements = () => {
  // Mock data - will be replaced with backend data later
  const announcements = [
    {
      id: 1,
      title: "Fall Semester Registration Opens",
      content: "Registration for the Fall 2024 semester begins next Monday. Early registration ensures better class selection and scheduling options.",
      date: "2024-07-20",
      time: "09:00 AM",
      category: "Academic",
      priority: "high",
      author: "Academic Office"
    },
    {
      id: 2,
      title: "Annual Science Fair Results",
      content: "Congratulations to all participants in this year's science fair. Winners will be announced during the assembly this Friday.",
      date: "2024-07-22",
      time: "02:30 PM", 
      category: "Events",
      priority: "medium",
      author: "Science Department"
    },
    {
      id: 3,
      title: "Campus Safety Updates",
      content: "New security measures have been implemented across campus. Please review the updated safety protocols in your student handbook.",
      date: "2024-07-18",
      time: "11:00 AM",
      category: "Safety",
      priority: "high",
      author: "Administration"
    },
    {
      id: 4,
      title: "Library Extended Hours",
      content: "The library will now be open until 10 PM on weekdays to better support student study needs during exam periods.",
      date: "2024-07-15",
      time: "08:00 AM",
      category: "Services",
      priority: "low",
      author: "Library Services"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      default: return 'secondary';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Academic': return <Calendar className="w-4 h-4" />;
      case 'Events': return <Users className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Latest Announcements
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest news and important information from our school community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {announcements.map((announcement, index) => (
            <Card 
              key={announcement.id}
              className="p-6 hover:shadow-hover transition-smooth bg-gradient-card border-0 animate-slide-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(announcement.category)}
                  <Badge variant="outline" className="text-xs">
                    {announcement.category}
                  </Badge>
                </div>
                <Badge variant={getPriorityColor(announcement.priority)} className="text-xs">
                  {announcement.priority}
                </Badge>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-smooth">
                {announcement.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {announcement.content}
              </p>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(announcement.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {announcement.time}
                  </span>
                </div>
                <span className="font-medium">{announcement.author}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Announcements;