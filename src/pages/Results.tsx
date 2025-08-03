import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Navbar from "@/components/Navbar";

interface Subject {
  name: string;
  fullMarks: number;
  obtained: number;
}

interface ResultCard {
  id: string;
  term: string;
  class: string;
  year: string;
  subjects: Subject[];
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
}

const Results = () => {
  const [selectedTerm, setSelectedTerm] = useState<"Final" | "Mid-term">("Final");

  // Sample data - in real app this would come from API
  const sampleResults: ResultCard[] = [
    {
      id: "1",
      term: "Final",
      class: "Class 10",
      year: "2023-24",
      subjects: [
        { name: "Mathematics", fullMarks: 100, obtained: 92 },
        { name: "Physics", fullMarks: 100, obtained: 88 },
        { name: "Chemistry", fullMarks: 100, obtained: 85 },
        { name: "Biology", fullMarks: 100, obtained: 90 },
        { name: "English", fullMarks: 100, obtained: 94 },
      ],
      totalMarks: 500,
      obtainedMarks: 449,
      percentage: 89.8,
      grade: "A+"
    },
    {
      id: "2",
      term: "Final",
      class: "Class 9",
      year: "2022-23",
      subjects: [
        { name: "Mathematics", fullMarks: 100, obtained: 87 },
        { name: "Physics", fullMarks: 100, obtained: 83 },
        { name: "Chemistry", fullMarks: 100, obtained: 80 },
        { name: "Biology", fullMarks: 100, obtained: 85 },
        { name: "English", fullMarks: 100, obtained: 89 },
      ],
      totalMarks: 500,
      obtainedMarks: 424,
      percentage: 84.8,
      grade: "A"
    },
    {
      id: "3",
      term: "Mid-term",
      class: "Class 10",
      year: "2023-24",
      subjects: [
        { name: "Mathematics", fullMarks: 50, obtained: 45 },
        { name: "Physics", fullMarks: 50, obtained: 42 },
        { name: "Chemistry", fullMarks: 50, obtained: 40 },
        { name: "Biology", fullMarks: 50, obtained: 44 },
        { name: "English", fullMarks: 50, obtained: 47 },
      ],
      totalMarks: 250,
      obtainedMarks: 218,
      percentage: 87.2,
      grade: "A+"
    },
  ];

  const filteredResults = sampleResults.filter(result => result.term === selectedTerm);

  const ResultTable = ({ result }: { result: ResultCard }) => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>{result.class} - {result.year} ({result.term})</span>
          <span className="text-lg font-semibold text-primary">Grade: {result.grade}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject</TableHead>
              <TableHead className="text-center">Full Marks</TableHead>
              <TableHead className="text-center">Obtained Marks</TableHead>
              <TableHead className="text-center">Percentage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.subjects.map((subject, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{subject.name}</TableCell>
                <TableCell className="text-center">{subject.fullMarks}</TableCell>
                <TableCell className="text-center">{subject.obtained}</TableCell>
                <TableCell className="text-center">
                  {((subject.obtained / subject.fullMarks) * 100).toFixed(1)}%
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="bg-muted/50 font-semibold">
              <TableCell>Total</TableCell>
              <TableCell className="text-center">{result.totalMarks}</TableCell>
              <TableCell className="text-center">{result.obtainedMarks}</TableCell>
              <TableCell className="text-center">{result.percentage}%</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Results & Grades</h1>
            <p className="text-muted-foreground">Academic performance overview</p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={selectedTerm === "Final" ? "default" : "outline"}
              onClick={() => setSelectedTerm("Final")}
            >
              Final Results
            </Button>
            <Button
              variant={selectedTerm === "Mid-term" ? "default" : "outline"}
              onClick={() => setSelectedTerm("Mid-term")}
            >
              Mid-term Results
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {filteredResults.length > 0 ? (
            filteredResults.map((result) => (
              <ResultTable key={result.id} result={result} />
            ))
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">
                    No {selectedTerm} Results Available
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Results will appear here once they are uploaded.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;