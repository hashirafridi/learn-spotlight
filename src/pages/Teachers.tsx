import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserCheck, UserX, Clock, MessageSquarePlus, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Teacher {
  id: string;
  name: string;
  subject: string;
  status: "present" | "absent" | "on-leave";
  reason?: string;
}

interface Message {
  id: string;
  author: string;
  title: string;
  content: string;
  timestamp: Date;
  priority: "normal" | "high" | "urgent";
}

const Teachers = () => {
  const { toast } = useToast();
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [messageTitle, setMessageTitle] = useState("");
  const [messageContent, setMessageContent] = useState("");
  const [messagePriority, setMessagePriority] = useState<"normal" | "high" | "urgent">("normal");

  // Mock data - in real app this would come from backend
  const [teachers] = useState<Teacher[]>([
    { id: "1", name: "Sarah Johnson", subject: "Mathematics", status: "present" },
    { id: "2", name: "Michael Brown", subject: "English Literature", status: "absent", reason: "Sick leave" },
    { id: "3", name: "Emily Davis", subject: "Physics", status: "present" },
    { id: "4", name: "Robert Wilson", subject: "Chemistry", status: "on-leave", reason: "Personal leave" },
    { id: "5", name: "Lisa Anderson", subject: "Biology", status: "present" },
    { id: "6", name: "David Martinez", subject: "History", status: "absent", reason: "Family emergency" },
    { id: "7", name: "Jennifer Taylor", subject: "Geography", status: "present" },
    { id: "8", name: "Thomas White", subject: "Art", status: "on-leave", reason: "Maternity leave" },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      author: "Principal Smith",
      title: "Staff Meeting Reminder",
      content: "Reminder: Staff meeting tomorrow at 2:00 PM in the conference room. Please prepare your monthly reports.",
      timestamp: new Date(2024, 7, 10, 9, 30),
      priority: "high"
    },
    {
      id: "2",
      author: "Sarah Johnson",
      title: "Mathematics Department Update",
      content: "New textbooks have arrived for Grade 10 Mathematics. Please collect them from the resource center.",
      timestamp: new Date(2024, 7, 9, 14, 15),
      priority: "normal"
    },
    {
      id: "3",
      author: "Admin Office",
      title: "Holiday Notice",
      content: "School will be closed on Monday, August 15th for Independence Day. Classes will resume on Tuesday.",
      timestamp: new Date(2024, 7, 8, 11, 0),
      priority: "urgent"
    },
  ]);

  const presentTeachers = teachers.filter(t => t.status === "present");
  const absentTeachers = teachers.filter(t => t.status === "absent");
  const onLeaveTeachers = teachers.filter(t => t.status === "on-leave");

  const getStatusIcon = (status: Teacher["status"]) => {
    switch (status) {
      case "present":
        return <UserCheck className="w-4 h-4 text-green-600" />;
      case "absent":
        return <UserX className="w-4 h-4 text-red-600" />;
      case "on-leave":
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: Teacher["status"]) => {
    switch (status) {
      case "present":
        return <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>;
      case "absent":
        return <Badge variant="destructive">Absent</Badge>;
      case "on-leave":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">On Leave</Badge>;
    }
  };

  const getPriorityBadge = (priority: Message["priority"]) => {
    switch (priority) {
      case "normal":
        return <Badge variant="outline">Normal</Badge>;
      case "high":
        return <Badge variant="default" className="bg-orange-100 text-orange-800 hover:bg-orange-100">High</Badge>;
      case "urgent":
        return <Badge variant="destructive">Urgent</Badge>;
    }
  };

  const handleAddMessage = () => {
    if (!messageTitle.trim() || !messageContent.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      author: "Current User", // In real app, this would be the logged-in user
      title: messageTitle,
      content: messageContent,
      timestamp: new Date(),
      priority: messagePriority,
    };

    setMessages([newMessage, ...messages]);
    setMessageTitle("");
    setMessageContent("");
    setMessagePriority("normal");
    setIsMessageDialogOpen(false);

    toast({
      title: "Success",
      description: "Message added successfully",
    });
  };

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Teachers Dashboard</h1>
            <p className="text-muted-foreground mt-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {today}
            </p>
          </div>
          
          <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4" />
                Add Message
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Message</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Message Title</Label>
                  <Input
                    id="title"
                    value={messageTitle}
                    onChange={(e) => setMessageTitle(e.target.value)}
                    placeholder="Enter message title"
                  />
                </div>
                <div>
                  <Label htmlFor="content">Message Content</Label>
                  <Textarea
                    id="content"
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="Enter your message"
                    rows={4}
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <select
                    id="priority"
                    value={messagePriority}
                    onChange={(e) => setMessagePriority(e.target.value as "normal" | "high" | "urgent")}
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <Button onClick={handleAddMessage} className="w-full">
                  Add Message
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Attendance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Present Today</CardTitle>
              <UserCheck className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{presentTeachers.length}</div>
              <p className="text-xs text-muted-foreground">
                out of {teachers.length} teachers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
              <UserX className="w-4 h-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{absentTeachers.length}</div>
              <p className="text-xs text-muted-foreground">
                {absentTeachers.length > 0 ? "require attention" : "all accounted for"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">On Leave</CardTitle>
              <Clock className="w-4 h-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{onLeaveTeachers.length}</div>
              <p className="text-xs text-muted-foreground">
                scheduled leave
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Teacher Attendance List */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Teacher Attendance</h2>
            <div className="space-y-4">
              {teachers.map((teacher) => (
                <Card key={teacher.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(teacher.status)}
                        <div>
                          <h3 className="font-medium">{teacher.name}</h3>
                          <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(teacher.status)}
                        {teacher.reason && (
                          <p className="text-xs text-muted-foreground mt-1">{teacher.reason}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Messages Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Staff Messages</h2>
            <div className="space-y-4">
              {messages.map((message) => (
                <Card key={message.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{message.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <span>by {message.author}</span>
                          <span>•</span>
                          <span>{message.timestamp.toLocaleDateString()}</span>
                        </CardDescription>
                      </div>
                      {getPriorityBadge(message.priority)}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground">{message.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teachers;