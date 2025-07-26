import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import AddAssignmentDialog from "@/components/AddAssignmentDialog";
import { Calendar, FileText, Clock } from "lucide-react";

interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  class: string;
  subject: string;
  createdDate: string;
}

const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "Mathematics Problem Set",
    description: "Complete exercises 1-15 from Chapter 5: Quadratic Equations",
    dueDate: "2024-02-15",
    class: "Grade 10-A",
    subject: "Mathematics",
    createdDate: "2024-02-01"
  },
  {
    id: "2",
    title: "English Essay Writing",
    description: "Write a 500-word essay on 'The Impact of Technology on Society'",
    dueDate: "2024-02-20",
    class: "Grade 10-A",
    subject: "English",
    createdDate: "2024-02-02"
  },
  {
    id: "3",
    title: "Science Lab Report",
    description: "Submit lab report on Chemical Reactions experiment conducted last week",
    dueDate: "2024-02-12",
    class: "Grade 10-B",
    subject: "Chemistry",
    createdDate: "2024-01-30"
  },
  {
    id: "4",
    title: "History Research Project",
    description: "Research and present on World War II timeline and key events",
    dueDate: "2024-02-25",
    class: "Grade 10-B",
    subject: "History",
    createdDate: "2024-02-03"
  },
  {
    id: "5",
    title: "Physics Calculations",
    description: "Solve problems related to Motion and Force from Chapter 3",
    dueDate: "2024-02-18",
    class: "Grade 11-A",
    subject: "Physics",
    createdDate: "2024-02-01"
  }
];

const classes = ["All Classes", "Grade 10-A", "Grade 10-B", "Grade 11-A", "Grade 11-B", "Grade 12-A"];

const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  
  const filteredAssignments = selectedClass === "All Classes" 
    ? assignments 
    : assignments.filter(assignment => assignment.class === selectedClass);

  const handleAddAssignment = (newAssignment: Assignment) => {
    setAssignments(prev => [...prev, newAssignment]);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Assignments</h1>
            <p className="text-muted-foreground">Manage and track class assignments</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select a class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((className) => (
                  <SelectItem key={className} value={className}>
                    {className}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <AddAssignmentDialog onAddAssignment={handleAddAssignment} />
          </div>
        </div>

        {/* Assignments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssignments.map((assignment) => {
            const daysUntilDue = getDaysUntilDue(assignment.dueDate);
            const isOverdue = daysUntilDue < 0;
            const isUrgent = daysUntilDue <= 3 && daysUntilDue >= 0;
            
            return (
              <Card 
                key={assignment.id} 
                className="hover:shadow-hover transition-all duration-300 bg-gradient-card border-border/50"
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg font-semibold text-primary leading-tight">
                      {assignment.title}
                    </CardTitle>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      isOverdue 
                        ? 'bg-destructive/20 text-destructive' 
                        : isUrgent 
                        ? 'bg-warning/20 text-warning' 
                        : 'bg-success/20 text-success'
                    }`}>
                      {isOverdue ? 'Overdue' : isUrgent ? 'Due Soon' : 'Active'}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center text-primary font-medium">
                      <FileText className="w-4 h-4 mr-1" />
                      {assignment.subject}
                    </span>
                    <span className="flex items-center text-primary-light">
                      <Calendar className="w-4 h-4 mr-1" />
                      {assignment.class}
                    </span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {assignment.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Due Date:</span>
                      <span className="font-medium text-primary">
                        {formatDate(assignment.dueDate)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Created:</span>
                      <span className="text-muted-foreground">
                        {formatDate(assignment.createdDate)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-xs pt-2 border-t border-border/50">
                      <Clock className="w-3 h-3" />
                      <span className={`font-medium ${
                        isOverdue ? 'text-destructive' : isUrgent ? 'text-warning' : 'text-muted-foreground'
                      }`}>
                        {isOverdue 
                          ? `${Math.abs(daysUntilDue)} days overdue` 
                          : daysUntilDue === 0 
                          ? 'Due today' 
                          : `${daysUntilDue} days remaining`
                        }
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No assignments found</h3>
            <p className="text-muted-foreground">
              {selectedClass === "All Classes" 
                ? "No assignments have been created yet." 
                : `No assignments found for ${selectedClass}.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;