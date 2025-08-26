import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, GraduationCap, CreditCard, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const navigate = useNavigate();

  // Mock user data - in real app this would come from authentication/API
  const userData = {
    name: "John Smith",
    rollNo: "ST2024001",
    class: "Grade 10-A",
    classTeacher: "Mrs. Sarah Johnson",
    feeStatus: "uploaded", // "uploaded" | "not_uploaded"
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome back, {userData.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's your student dashboard overview
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <Card className="lg:col-span-2 shadow-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Student Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-6">
                <img 
                  src={userData.profileImage} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary/10"
                />
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                      <p className="text-lg font-semibold text-foreground">{userData.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Roll Number</label>
                      <p className="text-lg font-semibold text-foreground">{userData.rollNo}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Class</label>
                      <p className="text-lg font-semibold text-foreground">{userData.class}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Class Teacher</label>
                      <p className="text-lg font-semibold text-foreground">{userData.classTeacher}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fee Status Card */}
          <Card className="shadow-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Fee Status
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-4">
                {userData.feeStatus === "uploaded" ? (
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              
              <Badge 
                variant={userData.feeStatus === "uploaded" ? "default" : "destructive"}
                className="text-sm px-4 py-2"
              >
                {userData.feeStatus === "uploaded" ? "Fee Paid" : "Fee Pending"}
              </Badge>
              
              <p className="text-sm text-muted-foreground mt-3">
                {userData.feeStatus === "uploaded" 
                  ? "Your fee payment has been processed successfully" 
                  : "Please upload your fee payment receipt"
                }
              </p>
              
              {userData.feeStatus !== "uploaded" && (
                <Button className="mt-4 w-full" variant="outline">
                  Upload Receipt
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-primary mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <GraduationCap className="w-6 h-6" />
              View Grades
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <User className="w-6 h-6" />
              Update Profile
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <CreditCard className="w-6 h-6" />
              Payment History
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Schedule
            </Button>
          </div>
        </div>

        {/* Additional Quick Actions for Academic Features */}
        <div className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => navigate('/assignments')}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Assignments
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => navigate('/fee-payment')}
            >
              <CreditCard className="w-6 h-6" />
              Fee Payment
            </Button>
          </div>
        </div>

        {/* School Management Messages */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-primary mb-4">School Announcements</h2>
          <div className="space-y-4">
            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="default" className="text-xs">
                    Important
                  </Badge>
                  <span className="text-sm text-muted-foreground">Dec 20, 2024</span>
                </div>
                <CardTitle className="text-lg">Winter Vacation Notice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Dear Students, Winter vacation will begin from December 25th, 2024 and classes will resume on January 8th, 2025. Please complete all pending assignments before the vacation.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    General
                  </Badge>
                  <span className="text-sm text-muted-foreground">Dec 18, 2024</span>
                </div>
                <CardTitle className="text-lg">Annual Sports Day</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Annual Sports Day will be held on January 15th, 2025. All students are encouraged to participate. Registration forms are available at the sports office.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    Reminder
                  </Badge>
                  <span className="text-sm text-muted-foreground">Dec 15, 2024</span>
                </div>
                <CardTitle className="text-lg">Parent-Teacher Meeting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Monthly parent-teacher meeting is scheduled for December 22nd, 2024 from 10:00 AM to 12:00 PM. Parents are requested to attend.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Rules and Regulations */}
        <div className="mt-8 mb-8">
          <h2 className="text-xl font-semibold text-primary mb-4">Rules & Regulations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Monday Inspection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every Monday, grooming inspection will be conducted. Students must have clean, trimmed nails and properly styled hair according to school guidelines.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Uniform Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Proper school uniform is mandatory daily. Students out of uniform will not be allowed in classrooms. PE uniform required for sports periods.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Assignment Rules
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All assignments must be submitted on time. Late submissions will result in grade penalties. Handwriting should be neat and legible.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Attendance Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Minimum 75% attendance is required. Students with lower attendance may not be allowed to appear for exams. Medical certificates required for sick leave.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L12 12m6.364 6.364L12 12m-6.364-6.364L12 12" />
                  </svg>
                  Mobile Phone Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Mobile phones are strictly prohibited during school hours. Devices will be confiscated if found and returned only to parents.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Behavior Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Respectful behavior towards teachers and peers is expected. Bullying, inappropriate language, or disruptive behavior will result in disciplinary action.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;