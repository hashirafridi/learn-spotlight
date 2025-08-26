import { useState } from "react";
import Navbar from "../components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, AlertCircle, Target, Calendar } from "lucide-react";

const Syllabus = () => {
  const [selectedClass] = useState("Class 9");

  const syllabusData = {
    "Class 9": {
      subjects: [
        {
          name: "Mathematics",
          icon: "📐",
          chapters: [
            {
              name: "Number Systems",
              topics: ["Real Numbers", "Rational Numbers", "Irrational Numbers"],
              midImportant: ["Real Numbers", "Rational Numbers"],
              finalImportant: ["All topics equally important"]
            },
            {
              name: "Polynomials", 
              topics: ["Introduction to Polynomials", "Remainder Theorem", "Factorization"],
              midImportant: ["Introduction to Polynomials"],
              finalImportant: ["Remainder Theorem", "Factorization"]
            },
            {
              name: "Coordinate Geometry",
              topics: ["Cartesian System", "Plotting Points", "Distance Formula"],
              midImportant: ["Cartesian System", "Plotting Points"],
              finalImportant: ["Distance Formula"]
            }
          ]
        },
        {
          name: "Physics",
          icon: "⚛️",
          chapters: [
            {
              name: "Motion",
              topics: ["Uniform Motion", "Non-uniform Motion", "Acceleration"],
              midImportant: ["Uniform Motion", "Non-uniform Motion"],
              finalImportant: ["Acceleration", "Equations of Motion"]
            },
            {
              name: "Force and Laws of Motion",
              topics: ["Newton's Laws", "Momentum", "Conservation of Momentum"],
              midImportant: ["Newton's First Law", "Newton's Second Law"],
              finalImportant: ["Newton's Third Law", "Conservation of Momentum"]
            }
          ]
        },
        {
          name: "Chemistry",
          icon: "🧪",
          chapters: [
            {
              name: "Matter in Our Surroundings",
              topics: ["States of Matter", "Particle Nature", "Evaporation"],
              midImportant: ["States of Matter", "Particle Nature"],
              finalImportant: ["Evaporation", "Factors affecting evaporation"]
            },
            {
              name: "Is Matter Around Us Pure",
              topics: ["Mixtures", "Solutions", "Separation Techniques"],
              midImportant: ["Mixtures", "Solutions"],
              finalImportant: ["Separation Techniques"]
            }
          ]
        },
        {
          name: "Biology",
          icon: "🧬",
          chapters: [
            {
              name: "The Fundamental Unit of Life",
              topics: ["Cell Theory", "Cell Structure", "Cell Organelles"],
              midImportant: ["Cell Theory", "Cell Structure"],
              finalImportant: ["Cell Organelles", "Functions of organelles"]
            },
            {
              name: "Tissues",
              topics: ["Plant Tissues", "Animal Tissues", "Tissue Functions"],
              midImportant: ["Plant Tissues", "Animal Tissues"],
              finalImportant: ["Tissue Functions"]
            }
          ]
        }
      ]
    }
  };

  const currentSyllabus = syllabusData[selectedClass as keyof typeof syllabusData];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Syllabus</h1>
            <p className="text-muted-foreground mt-1">
              Complete curriculum and important topics for {selectedClass}
            </p>
          </div>
        </div>

        <Tabs defaultValue="chapters" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="chapters">All Chapters</TabsTrigger>
            <TabsTrigger value="mid">Mid Term</TabsTrigger>
            <TabsTrigger value="final">Final Term</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chapters" className="mt-4">
            <div className="grid gap-6">
              {currentSyllabus.subjects.map((subject, index) => (
                <Card key={index} className="border border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <span className="text-2xl">{subject.icon}</span>
                      <span className="text-xl">{subject.name}</span>
                    </CardTitle>
                    <CardDescription>
                      {subject.chapters.length} chapters to cover this academic year
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {subject.chapters.map((chapter, chapterIndex) => (
                        <Card key={chapterIndex} className="border border-muted">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                                Ch {chapterIndex + 1}
                              </span>
                              {chapter.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {chapter.topics.map((topic, topicIndex) => (
                                <Badge key={topicIndex} variant="secondary">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="mid" className="mt-4">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-orange-700">Important Topics for Mid Term Exam</h2>
            </div>
            <div className="grid gap-6">
              {currentSyllabus.subjects.map((subject, index) => (
                <Card key={index} className="border border-orange-200 bg-orange-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-orange-700">
                      <span className="text-2xl">{subject.icon}</span>
                      <span className="text-xl">{subject.name}</span>
                    </CardTitle>
                    <CardDescription className="text-orange-600">
                      Focus areas for mid term examination
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {subject.chapters.map((chapter, chapterIndex) => (
                        <Card key={chapterIndex} className="border border-orange-300 bg-white/50">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg text-orange-700">
                              {chapter.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {chapter.midImportant.map((topic, topicIndex) => (
                                <Badge key={topicIndex} className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="final" className="mt-4">
            <div className="flex items-center gap-2 mb-6">
              <AlertCircle className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold text-red-700">Important Topics for Final Term Exam</h2>
            </div>
            <div className="grid gap-6">
              {currentSyllabus.subjects.map((subject, index) => (
                <Card key={index} className="border border-red-200 bg-red-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-red-700">
                      <span className="text-2xl">{subject.icon}</span>
                      <span className="text-xl">{subject.name}</span>
                    </CardTitle>
                    <CardDescription className="text-red-600">
                      Focus areas for final term examination
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {subject.chapters.map((chapter, chapterIndex) => (
                        <Card key={chapterIndex} className="border border-red-300 bg-white/50">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg text-red-700">
                              {chapter.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {chapter.finalImportant.map((topic, topicIndex) => (
                                <Badge key={topicIndex} className="bg-red-100 text-red-700 hover:bg-red-200">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 border border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Calendar className="w-5 h-5" />
              Exam Schedule Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-700">Mid Term Exams</h4>
                <p className="text-sm text-blue-600">
                  Focus on first half of each chapter and basic concepts
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-700">Final Term Exams</h4>
                <p className="text-sm text-blue-600">
                  Comprehensive coverage including advanced topics and applications
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Syllabus;