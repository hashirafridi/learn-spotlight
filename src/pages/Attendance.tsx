import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Check, X, UserMinus, Save } from "lucide-react";
import Navbar from "../components/Navbar";
import { useToast } from "@/hooks/use-toast";

// Mock data for classes and students
const mockClasses = [
  { id: "1", name: "Grade 10A", subject: "Mathematics", totalStudents: 25 },
  { id: "2", name: "Grade 10B", subject: "Mathematics", totalStudents: 23 },
  { id: "3", name: "Grade 9A", subject: "Science", totalStudents: 28 },
  { id: "4", name: "Grade 9B", subject: "Science", totalStudents: 26 },
];

const mockStudents = [
  { id: "1", name: "Alex Johnson", rollNumber: "001", classId: "1" },
  { id: "2", name: "Sarah Williams", rollNumber: "002", classId: "1" },
  { id: "3", name: "Michael Brown", rollNumber: "003", classId: "1" },
  { id: "4", name: "Emma Davis", rollNumber: "004", classId: "1" },
  { id: "5", name: "James Wilson", rollNumber: "005", classId: "1" },
  { id: "6", name: "Olivia Miller", rollNumber: "006", classId: "1" },
  { id: "7", name: "William Garcia", rollNumber: "007", classId: "1" },
  { id: "8", name: "Sophia Rodriguez", rollNumber: "008", classId: "1" },
  { id: "9", name: "Benjamin Martinez", rollNumber: "009", classId: "1" },
  { id: "10", name: "Isabella Anderson", rollNumber: "010", classId: "1" },
  { id: "11", name: "Lucas Thompson", rollNumber: "011", classId: "2" },
  { id: "12", name: "Mia White", rollNumber: "012", classId: "2" },
  { id: "13", name: "Mason Harris", rollNumber: "013", classId: "2" },
  { id: "14", name: "Charlotte Clark", rollNumber: "014", classId: "2" },
  { id: "15", name: "Ethan Lewis", rollNumber: "015", classId: "2" },
];

type AttendanceStatus = "present" | "absent" | "leave";

interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}

export default function Attendance() {
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([]);
  const { toast } = useToast();

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Pre-selected class (Grade 10A)
  const selectedClass = "1";
  const selectedClassData = mockClasses.find(cls => cls.id === selectedClass);
  const studentsInClass = mockStudents.filter(student => student.classId === selectedClass);

  const getAttendanceStatus = (studentId: string): AttendanceStatus | null => {
    const record = attendanceData.find(record => record.studentId === studentId);
    return record?.status || null;
  };

  const markAttendance = (studentId: string, status: AttendanceStatus) => {
    setAttendanceData(prev => {
      const existing = prev.findIndex(record => record.studentId === studentId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { studentId, status };
        return updated;
      }
      return [...prev, { studentId, status }];
    });
  };

  const saveAttendance = () => {
    if (attendanceData.length === 0) {
      toast({
        title: "Error", 
        description: "Please mark attendance for at least one student.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically save to a backend
    toast({
      title: "Success",
      description: `Attendance saved for ${selectedClassData?.name} on ${currentDate}`,
    });
  };

  const getStatusIcon = (status: AttendanceStatus) => {
    switch (status) {
      case "present":
        return <Check className="h-4 w-4" />;
      case "absent":
        return <X className="h-4 w-4" />;
      case "leave":
        return <UserMinus className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case "present":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "absent":
        return "bg-red-500 hover:bg-red-600 text-white";
      case "leave":
        return "bg-blue-500 hover:bg-blue-600 text-white";
    }
  };

  const attendanceStats = {
    present: attendanceData.filter(r => r.status === "present").length,
    absent: attendanceData.filter(r => r.status === "absent").length,
    leave: attendanceData.filter(r => r.status === "leave").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <Navbar />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary">Student Attendance</h1>
            <p className="text-muted-foreground mt-1">Mark attendance for your classes</p>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {currentDate}
          </div>
        </div>

        {/* Class Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {selectedClassData?.name} - {selectedClassData?.subject}
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Attendance Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{studentsInClass.length}</div>
                <div className="text-sm text-muted-foreground">Total Students</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{attendanceStats.present}</div>
                <div className="text-sm text-muted-foreground">Present</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{attendanceStats.absent}</div>
                <div className="text-sm text-muted-foreground">Absent</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{attendanceStats.leave}</div>
                <div className="text-sm text-muted-foreground">Leave</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Student List */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-lg">Student Attendance - {selectedClassData?.name}</CardTitle>
            <Button onClick={saveAttendance} className="flex items-center gap-2 w-full sm:w-auto">
              <Save className="h-4 w-4" />
              Save Attendance
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentsInClass.map((student) => {
                const currentStatus = getAttendanceStatus(student.id);
                
                return (
                  <div 
                    key={student.id} 
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                        {student.rollNumber}
                      </div>
                      <div>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-sm text-muted-foreground">Roll No: {student.rollNumber}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {currentStatus && (
                        <Badge variant="secondary" className="mr-2 hidden sm:flex">
                          {getStatusIcon(currentStatus)}
                          <span className="ml-1 capitalize">{currentStatus}</span>
                        </Badge>
                      )}
                      
                      <div className="flex gap-1 w-full sm:w-auto">
                        <Button
                          size="sm"
                          variant={currentStatus === "present" ? "default" : "outline"}
                          className={`flex-1 sm:flex-none ${currentStatus === "present" ? getStatusColor("present") : ""}`}
                          onClick={() => markAttendance(student.id, "present")}
                        >
                          <Check className="h-4 w-4" />
                          <span className="ml-1 sm:hidden">Present</span>
                        </Button>
                        
                        <Button
                          size="sm"
                          variant={currentStatus === "leave" ? "default" : "outline"}
                          className={`flex-1 sm:flex-none ${currentStatus === "leave" ? getStatusColor("leave") : ""}`}
                          onClick={() => markAttendance(student.id, "leave")}
                        >
                          <UserMinus className="h-4 w-4" />
                          <span className="ml-1 sm:hidden">Leave</span>
                        </Button>
                        
                        <Button
                          size="sm"
                          variant={currentStatus === "absent" ? "default" : "outline"}
                          className={`flex-1 sm:flex-none ${currentStatus === "absent" ? getStatusColor("absent") : ""}`}
                          onClick={() => markAttendance(student.id, "absent")}
                        >
                          <X className="h-4 w-4" />
                          <span className="ml-1 sm:hidden">Absent</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}