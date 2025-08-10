import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, User, Edit, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Student {
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  admissionDate: string;
  feeStatus: string;
  currentClass: string;
  guardianName: string;
  guardianPhone: string;
  bloodGroup: string;
  emergencyContact: string;
}

// Mock student data
const mockStudent: Student = {
  rollNumber: "2024001",
  name: "John Doe",
  email: "john.doe@school.com",
  phone: "123-456-7890",
  address: "123 Main St, City, State",
  dateOfBirth: "2005-06-15",
  admissionDate: "2024-01-15",
  feeStatus: "paid",
  currentClass: "Grade 10-A",
  guardianName: "Jane Doe",
  guardianPhone: "098-765-4321",
  bloodGroup: "O+",
  emergencyContact: "Emergency Contact Name"
};

const StudentDetails = () => {
  const [searchRollNumber, setSearchRollNumber] = useState("");
  const [student, setStudent] = useState<Student | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Student | null>(null);
  const { toast } = useToast();

  const handleSearch = () => {
    if (!searchRollNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter a roll number to search",
        variant: "destructive",
      });
      return;
    }

    // Mock search - in real app, this would be an API call
    if (searchRollNumber === "2024001") {
      setStudent(mockStudent);
      setEditForm(mockStudent);
    } else {
      setStudent(null);
      toast({
        title: "Student Not Found",
        description: "No student found with the provided roll number",
        variant: "destructive",
      });
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // Mock save - in real app, this would be an API call
    setStudent(editForm);
    setIsEditing(false);
    toast({
      title: "Success",
      description: "Student details updated successfully",
    });
  };

  const handleCancel = () => {
    setEditForm(student);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof Student, value: string) => {
    setEditForm(prev => prev ? ({
      ...prev,
      [field]: value
    }) : null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Student Details</h2>
        <p className="text-muted-foreground">Search and manage student information</p>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Student
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="rollNumber">Roll Number</Label>
              <Input
                id="rollNumber"
                placeholder="Enter student roll number"
                value={searchRollNumber}
                onChange={(e) => setSearchRollNumber(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Student Details Section */}
      {student && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Student Information
              </CardTitle>
              <div className="flex gap-2">
                {!isEditing ? (
                  <Button onClick={handleEdit} variant="outline">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <>
                    <Button onClick={handleSave}>
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button onClick={handleCancel} variant="outline">
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
                
                <div>
                  <Label>Roll Number</Label>
                  <Input value={student.rollNumber} disabled />
                </div>

                <div>
                  <Label>Full Name</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.name || ""}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  ) : (
                    <Input value={student.name} disabled />
                  )}
                </div>

                <div>
                  <Label>Email</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.email || ""}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  ) : (
                    <Input value={student.email} disabled />
                  )}
                </div>

                <div>
                  <Label>Phone</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.phone || ""}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  ) : (
                    <Input value={student.phone} disabled />
                  )}
                </div>

                <div>
                  <Label>Date of Birth</Label>
                  {isEditing ? (
                    <Input
                      type="date"
                      value={editForm?.dateOfBirth || ""}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    />
                  ) : (
                    <Input value={student.dateOfBirth} disabled />
                  )}
                </div>
              </div>

              {/* Academic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Academic Information</h3>

                <div>
                  <Label>Current Class</Label>
                  {isEditing ? (
                    <Select value={editForm?.currentClass || ""} onValueChange={(value) => handleInputChange('currentClass', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Grade 9-A">Grade 9-A</SelectItem>
                        <SelectItem value="Grade 9-B">Grade 9-B</SelectItem>
                        <SelectItem value="Grade 10-A">Grade 10-A</SelectItem>
                        <SelectItem value="Grade 10-B">Grade 10-B</SelectItem>
                        <SelectItem value="Grade 11-A">Grade 11-A</SelectItem>
                        <SelectItem value="Grade 11-B">Grade 11-B</SelectItem>
                        <SelectItem value="Grade 12-A">Grade 12-A</SelectItem>
                        <SelectItem value="Grade 12-B">Grade 12-B</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input value={student.currentClass} disabled />
                  )}
                </div>

                <div>
                  <Label>Admission Date</Label>
                  <Input value={student.admissionDate} disabled />
                </div>

                <div>
                  <Label>Fee Status</Label>
                  {isEditing ? (
                    <Select value={editForm?.feeStatus || ""} onValueChange={(value) => handleInputChange('feeStatus', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="overdue">Overdue</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={student.feeStatus === 'paid' ? 'default' : student.feeStatus === 'pending' ? 'secondary' : 'destructive'}
                      >
                        {student.feeStatus.charAt(0).toUpperCase() + student.feeStatus.slice(1)}
                      </Badge>
                    </div>
                  )}
                </div>

                <div>
                  <Label>Blood Group</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.bloodGroup || ""}
                      onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
                    />
                  ) : (
                    <Input value={student.bloodGroup} disabled />
                  )}
                </div>
              </div>

              {/* Guardian Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Guardian Information</h3>

                <div>
                  <Label>Guardian Name</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.guardianName || ""}
                      onChange={(e) => handleInputChange('guardianName', e.target.value)}
                    />
                  ) : (
                    <Input value={student.guardianName} disabled />
                  )}
                </div>

                <div>
                  <Label>Guardian Phone</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.guardianPhone || ""}
                      onChange={(e) => handleInputChange('guardianPhone', e.target.value)}
                    />
                  ) : (
                    <Input value={student.guardianPhone} disabled />
                  )}
                </div>

                <div>
                  <Label>Emergency Contact</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.emergencyContact || ""}
                      onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    />
                  ) : (
                    <Input value={student.emergencyContact} disabled />
                  )}
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Address Information</h3>

                <div>
                  <Label>Address</Label>
                  {isEditing ? (
                    <Input
                      value={editForm?.address || ""}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                    />
                  ) : (
                    <Input value={student.address} disabled />
                  )}
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> You can update student details like fee status, name, contact information, and class assignments. 
                  Academic records like subjects and marks can only be updated by teachers.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentDetails;