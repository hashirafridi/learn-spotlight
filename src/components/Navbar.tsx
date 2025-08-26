import { Button } from "@/components/ui/button";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Book, GraduationCap, Calendar, FileText, Home, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In real app, this would clear authentication
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-primary">EduPortal</span>
          </div>

          {/* Navigation Menu */}
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-2">
              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Dashboard
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/syllabus')}
                  className="flex items-center gap-2"
                >
                  <Book className="w-4 h-4" />
                  Syllabus
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/teachers')}
                  className="flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4" />
                  Teachers
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/results')}
                  className="flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4" />
                  Results & Grades
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/attendance')}
                  className="flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Attendance
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/assignments')}
                  className="flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Assignments
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/timings')}
                  className="flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Timings
                </Button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="flex items-center gap-2 ml-4"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;