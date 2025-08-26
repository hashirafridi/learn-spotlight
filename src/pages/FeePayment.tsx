import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CreditCard, Construction } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";

const FeePayment = () => {
  const navigate = useNavigate();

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

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <CreditCard className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Fee Payment</h1>
            <p className="text-muted-foreground mt-1">
              Manage your school fee payments and view payment history
            </p>
          </div>
        </div>

        {/* Under Development Notice */}
        <div className="flex justify-center items-center min-h-[400px]">
          <Card className="w-full max-w-md text-center border-2 border-dashed border-muted">
            <CardHeader className="pb-4">
              <div className="flex justify-center mb-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <Construction className="w-12 h-12 text-orange-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-foreground">
                Under Development
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                The Fee Payment feature is currently being developed. 
                You'll be able to manage all your fee payments here soon.
              </p>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Coming Soon:</h3>
                <ul className="text-sm text-muted-foreground space-y-1 text-left">
                  <li>• Online fee payment</li>
                  <li>• Payment history</li>
                  <li>• Receipt download</li>
                  <li>• Fee structure details</li>
                  <li>• Payment reminders</li>
                </ul>
              </div>
              <Button 
                onClick={() => navigate('/dashboard')}
                className="w-full"
              >
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FeePayment;