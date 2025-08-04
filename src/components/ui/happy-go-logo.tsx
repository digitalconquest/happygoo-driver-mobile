import { Card, CardContent } from "@/components/ui/card";

export function HappyGoLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="/lovable-uploads/95a88e7c-238d-4f9a-bd99-342df3918f2b.png" 
        alt="Happy Go - Driver Delivery App" 
        className="max-w-full h-auto"
      />
    </div>
  );
}

export function HappyGoSplash() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-brand p-4">
      <Card className="bg-card/95 backdrop-blur-sm shadow-primary border-white/20 p-8">
        <CardContent className="text-center space-y-6">
          <HappyGoLogo className="mb-4" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Happy Go</h1>
            <p className="text-muted-foreground">Driver Delivery App</p>
          </div>
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </CardContent>
      </Card>
    </div>
  );
}