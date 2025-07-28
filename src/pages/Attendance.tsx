import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Users, Check, X, Clock, Save } from "lucide-react";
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

type AttendanceStatus = "present" | "absent" | "late";

interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}

export default function Attendance() {
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([]);
  const { toast } = useToast();

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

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
    if (!selectedClass) {
      toast({
        title: "Error",
        description: "Please select a class first.",
        variant: "destructive",
      });
      return;
    }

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
      case "late":
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case "present":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "absent":
        return "bg-red-500 hover:bg-red-600 text-white";
      case "late":
        return "bg-yellow-500 hover:bg-yellow-600 text-white";
    }
  };

  const attendanceStats = {
    present: attendanceData.filter(r => r.status === "present").length,
    absent: attendanceData.filter(r => r.status === "absent").length,
    late: attendanceData.filter(r => r.status === "late").length,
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

        {/* Class Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Select Class
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-full md:w-96">
                <SelectValue placeholder="Choose a class..." />
              </SelectTrigger>
              <SelectContent>
                {mockClasses.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    {cls.name} - {cls.subject} ({cls.totalStudents} students)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {selectedClass && (
          <>
            {/* Attendance Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                    <div className="text-2xl font-bold text-yellow-600">{attendanceStats.late}</div>
                    <div className="text-sm text-muted-foreground">Late</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Student List */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Student Attendance - {selectedClassData?.name}</CardTitle>
                <Button onClick={saveAttendance} className="flex items-center gap-2">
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
                        className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                            {student.rollNumber}
                          </div>
                          <div>
                            <div className="font-medium">{student.name}</div>
                            <div className="text-sm text-muted-foreground">Roll No: {student.rollNumber}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {currentStatus && (
                            <Badge variant="secondary" className="mr-2">
                              {getStatusIcon(currentStatus)}
                              <span className="ml-1 capitalize">{currentStatus}</span>
                            </Badge>
                          )}
                          
                          <Button
                            size="sm"
                            variant={currentStatus === "present" ? "default" : "outline"}
                            className={currentStatus === "present" ? getStatusColor("present") : ""}
                            onClick={() => markAttendance(student.id, "present")}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          
                          <Button
                            size="sm"
                            variant={currentStatus === "late" ? "default" : "outline"}
                            className={currentStatus === "late" ? getStatusColor("late") : ""}
                            onClick={() => markAttendance(student.id, "late")}
                          >
                            <Clock className="h-4 w-4" />
                          </Button>
                          
                          <Button
                            size="sm"
                            variant={currentStatus === "absent" ? "default" : "outline"}
                            className={currentStatus === "absent" ? getStatusColor("absent") : ""}
                            onClick={() => markAttendance(student.id, "absent")}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}