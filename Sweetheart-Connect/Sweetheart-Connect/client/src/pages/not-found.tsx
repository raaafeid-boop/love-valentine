import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md mx-4 shadow-xl border-0">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive font-bold items-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-hand">Heartbroken (404)</h1>
          </div>

          <p className="mt-4 text-lg text-gray-600 mb-6 font-body">
            Oh no! The page you're looking for seems to have wandered off... maybe it's looking for love?
          </p>

          <Link href="/">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3">
              Go Back Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
