import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Calendar, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";

const Timings = () => {
  const navigate = useNavigate();

  const regularTimings = [
    { activity: "Morning Assembly", time: "8:00 AM - 8:15 AM", type: "assembly" },
    { activity: "Period 1", time: "8:15 AM - 9:00 AM", type: "period" },
    { activity: "Period 2", time: "9:00 AM - 9:45 AM", type: "period" },
    { activity: "Period 3", time: "9:45 AM - 10:30 AM", type: "period" },
    { activity: "Break Time", time: "10:30 AM - 10:50 AM", type: "break" },
    { activity: "Period 4", time: "10:50 AM - 11:35 AM", type: "period" },
    { activity: "Period 5", time: "11:35 AM - 12:20 PM", type: "period" },
    { activity: "Period 6", time: "12:20 PM - 1:05 PM", type: "period" },
    { activity: "Lunch Break", time: "1:05 PM - 1:45 PM", type: "break" },
    { activity: "Period 7", time: "1:45 PM - 2:30 PM", type: "period" },
    { activity: "Period 8", time: "2:30 PM - 3:15 PM", type: "period" },
    { activity: "School Closing", time: "3:15 PM", type: "closing" },
  ];

  const ramadanTimings = [
    { activity: "Morning Assembly", time: "8:30 AM - 8:45 AM", type: "assembly" },
    { activity: "Period 1", time: "8:45 AM - 9:20 AM", type: "period" },
    { activity: "Period 2", time: "9:20 AM - 9:55 AM", type: "period" },
    { activity: "Period 3", time: "9:55 AM - 10:30 AM", type: "period" },
    { activity: "Break Time", time: "10:30 AM - 10:45 AM", type: "break" },
    { activity: "Period 4", time: "10:45 AM - 11:20 AM", type: "period" },
    { activity: "Period 5", time: "11:20 AM - 11:55 AM", type: "period" },
    { activity: "Period 6", time: "11:55 AM - 12:30 PM", type: "period" },
    { activity: "Lunch Break", time: "12:30 PM - 1:00 PM", type: "break" },
    { activity: "Period 7", time: "1:00 PM - 1:35 PM", type: "period" },
    { activity: "School Closing", time: "1:35 PM", type: "closing" },
  ];

  const getRowClass = (type: string) => {
    switch (type) {
      case "assembly":
        return "bg-blue-50 dark:bg-blue-950/20";
      case "period":
        return "bg-green-50 dark:bg-green-950/20";
      case "break":
        return "bg-orange-50 dark:bg-orange-950/20";
      case "closing":
        return "bg-purple-50 dark:bg-purple-950/20";
      default:
        return "";
    }
  };

  const TimingTable = ({ timings, title }: { timings: typeof regularTimings; title: string }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Activity</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {timings.map((timing, index) => (
              <TableRow key={index} className={getRowClass(timing.type)}>
                <TableCell className="font-medium">{timing.activity}</TableCell>
                <TableCell>{timing.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">School Timings</h1>
            <p className="text-muted-foreground mt-1">Daily schedule and timing information</p>
          </div>
        </div>

        <Tabs defaultValue="regular" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="regular" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Regular Schedule
            </TabsTrigger>
            <TabsTrigger value="ramadan" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Ramadan Schedule
            </TabsTrigger>
          </TabsList>

          <TabsContent value="regular">
            <TimingTable timings={regularTimings} title="Regular School Timings" />
          </TabsContent>

          <TabsContent value="ramadan">
            <TimingTable timings={ramadanTimings} title="Ramadan School Timings" />
          </TabsContent>
        </Tabs>

        {/* Legend */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-100 dark:bg-blue-950/20 rounded"></div>
                <span className="text-sm">Assembly</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-100 dark:bg-green-950/20 rounded"></div>
                <span className="text-sm">Periods</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-100 dark:bg-orange-950/20 rounded"></div>
                <span className="text-sm">Break Time</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-100 dark:bg-purple-950/20 rounded"></div>
                <span className="text-sm">Closing</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Timings;