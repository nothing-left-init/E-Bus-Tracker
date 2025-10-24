import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function DriverDashboard() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold font-headline">Driver Dashboard</h1>
        <Button asChild>
          <Link href="/driver/post-bus">
            <PlusCircle className="mr-2 h-4 w-4" />
            Post New Bus
          </Link>
        </Button>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Welcome, Driver/Travel!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Manage your bus schedules and information here.</p>
          {/* Driver features will be built here */}
        </CardContent>
      </Card>
    </div>
  );
}
