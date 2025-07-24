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
      </div>
    </div>
  );
};

export default Dashboard;