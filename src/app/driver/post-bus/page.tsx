import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BusInfoForm } from "@/components/bus/BusInfoForm";

export default function PostBusPage() {
  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Post Bus Information</CardTitle>
          <CardDescription>Fill in the details below to add a new bus to the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <BusInfoForm />
        </CardContent>
      </Card>
    </div>
  );
}
