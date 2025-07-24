import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

const UpcomingEvents = () => {
  // Mock data - will be replaced with backend data later
  const events = [
    {
      id: 1,
      title: "Annual Sports Day",
      description: "A day of athletic competitions, team sports, and community spirit. All students, parents, and faculty are invited to participate.",
      date: "2024-08-15",
      time: "08:00 AM - 05:00 PM",
      location: "Main Athletic Field",
      category: "Sports",
      attendees: 800,
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Science Exhibition 2024",
      description: "Students showcase their innovative projects and research. Open to public with interactive demonstrations and presentations.",
      date: "2024-08-22",
      time: "10:00 AM - 04:00 PM", 
      location: "Science Block, Halls A-D",
      category: "Academic",
      attendees: 500,
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Parent-Teacher Conference",
      description: "Meet with teachers to discuss student progress, upcoming goals, and educational development plans.",
      date: "2024-08-28",
      time: "02:00 PM - 06:00 PM",
      location: "Individual Classrooms",
      category: "Academic",
      attendees: 300,
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Cultural Arts Festival",
      description: "Celebrate diversity through music, dance, art exhibitions, and cultural performances from our international student community.",
      date: "2024-09-05",
      time: "06:00 PM - 09:00 PM",
      location: "Main Auditorium & Art Gallery",
      category: "Cultural",
      attendees: 600,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Sports': return 'success';
      case 'Academic': return 'primary';
      case 'Cultural': return 'accent';
      default: return 'secondary';
    }
  };

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Upcoming Events
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join us for exciting events that bring our school community together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <Card 
              key={event.id}
              className="overflow-hidden hover:shadow-hover transition-smooth bg-gradient-card border-0 animate-slide-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className="h-48 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${event.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <Badge variant={getCategoryColor(event.category)} className="shadow-sm">
                    {event.category}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-2xl font-bold">
                    {new Date(event.date).getDate()}
                  </div>
                  <div className="text-sm opacity-90">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-smooth">
                  {event.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {event.description}
                </p>
                
                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{event.attendees}+ expected attendees</span>
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-hero hover:opacity-90 transition-smooth">
                  <Calendar className="w-4 h-4 mr-2" />
                  Add to Calendar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;