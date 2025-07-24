import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* School Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-4">Excellence Academy</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Empowering minds, building futures. A leading educational institution 
              committed to academic excellence and character development.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="p-2 hover:bg-primary-light/20">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2 hover:bg-primary-light/20">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2 hover:bg-primary-light/20">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2 hover:bg-primary-light/20">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-warning transition-smooth">About Us</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Academic Programs</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Admissions</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Faculty</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Student Life</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Alumni</a></li>
            </ul>
          </div>
          
          {/* Academic Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-warning transition-smooth">Student Portal</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Library</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Academic Calendar</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Course Catalog</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Career Services</a></li>
              <li><a href="#" className="hover:text-warning transition-smooth">Support Services</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-warning" />
                <span>123 Education Ave, Learning City, LC 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-warning" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-warning" />
                <span>info@excellenceacademy.edu</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Office Hours</h5>
              <p className="text-sm text-primary-foreground/80">
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday: 9:00 AM - 2:00 PM
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-primary-light/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/80">
          <p>&copy; 2024 Excellence Academy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-warning transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-warning transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-warning transition-smooth">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;