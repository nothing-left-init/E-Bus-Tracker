import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminDashboard() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold font-headline mb-6">Admin Dashboard</h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Here you can manage drivers, travels, and bus information.</p>
          {/* Admin features will be built here */}
        </CardContent>
      </Card>
    </div>
  );
}
