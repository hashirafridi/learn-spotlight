import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Explore = () => {
  const navigate = useNavigate();
  // Mock gallery images - will be populated from admin later
  const galleryImages = [
    {
      id: 1,
      title: "Independence Day Celebration 2024",
      url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      category: "Events"
    },
    {
      id: 2,
      title: "Flag Hoisting Ceremony",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      category: "Events"
    },
    {
      id: 3,
      title: "Cultural Performance",
      url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      category: "Events"
    },
    {
      id: 4,
      title: "Student March",
      url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
      category: "Events"
    },
    {
      id: 5,
      title: "Award Ceremony",
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      category: "Events"
    },
    {
      id: 6,
      title: "Community Gathering",
      url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop",
      category: "Events"
    }
  ];

  // Mock news data - will be dynamic from admin later
  const newsHighlights = [
    {
      id: 1,
      title: "Outstanding Academic Results 2024",
      content: "Our students achieved exceptional results with 95% pass rate in board examinations.",
      date: "2024-07-20",
      category: "Academic",
      featured: true
    },
    {
      id: 2,
      title: "New Science Laboratory Inauguration",
      content: "State-of-the-art science laboratory with modern equipment now open for students.",
      date: "2024-07-18",
      category: "Infrastructure",
      featured: false
    },
    {
      id: 3,
      title: "Inter-School Sports Championship Win",
      content: "Our athletics team won the district championship for the third consecutive year.",
      date: "2024-07-15",
      category: "Sports",
      featured: true
    },
    {
      id: 4,
      title: "Teacher Training Program Completed",
      content: "Faculty completed advanced training in modern teaching methodologies and technology integration.",
      date: "2024-07-12",
      category: "Faculty",
      featured: false
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Academic': return 'primary';
      case 'Sports': return 'success';
      case 'Infrastructure': return 'secondary';
      case 'Faculty': return 'accent';
      default: return 'secondary';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary via-primary-glow to-primary">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Explore Our School
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Discover our vibrant community, achievements, and the journey of excellence
          </p>
        </div>
      </section>

      {/* Welcome Video Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
            Welcome Video
          </h2>
          <div className="aspect-video w-full rounded-lg overflow-hidden shadow-elegant">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="School Welcome Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Photo Gallery
            </h2>
            <p className="text-xl text-muted-foreground">
              Capturing moments from our special events and celebrations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Card 
                key={image.id}
                className="overflow-hidden hover:shadow-hover transition-smooth group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-semibold text-lg">{image.title}</h3>
                      <Badge variant="secondary" className="mt-2">
                        {image.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News and Highlights Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              News & Highlights
            </h2>
            <p className="text-xl text-muted-foreground">
              Stay updated with our latest achievements and announcements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {newsHighlights.map((news, index) => (
              <Card 
                key={news.id}
                className={`p-6 hover:shadow-hover transition-smooth animate-slide-in ${
                  news.featured ? 'border-primary/20 bg-gradient-card' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <Badge variant={getCategoryColor(news.category)}>
                    {news.category}
                  </Badge>
                  {news.featured && (
                    <Badge variant="accent" className="ml-2">
                      Featured
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 hover:text-primary transition-smooth">
                  {news.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {news.content}
                </p>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(news.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Explore;