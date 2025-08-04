import { useState } from "react";
import { MobileHeader } from "@/components/ui/mobile-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Phone, 
  MapPin, 
  Star, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Settings,
  HelpCircle,
  LogOut,
  Edit2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProfileProps {
  isOnline: boolean;
  phoneNumber: string;
  onLogout: () => void;
}

export function Profile({ isOnline, phoneNumber, onLogout }: ProfileProps) {
  const { toast } = useToast();
  const [driverData] = useState({
    name: "Alex Johnson",
    rating: 4.8,
    totalDeliveries: 342,
    totalEarnings: 2840.50,
    hoursWorked: 156,
    joinDate: "March 2023",
    vehicleType: "Motorcycle",
    licenseNumber: "DL123456789"
  });

  const handleEditProfile = () => {
    toast({
      title: "Coming Soon",
      description: "Profile editing will be available in the next update",
    });
  };

  const handleSettings = () => {
    toast({
      title: "Settings",
      description: "Settings panel coming soon",
    });
  };

  const handleHelp = () => {
    toast({
      title: "Help & Support",
      description: "Help center coming soon",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader 
        title="Profile" 
        isOnline={isOnline}
      />
      
      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card className="bg-gradient-card backdrop-blur-sm shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="h-16 w-16 ring-2 ring-primary/20">
                <AvatarImage src="/placeholder-avatar.jpg" alt="Driver" />
                <AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg font-bold">
                  {driverData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-foreground truncate">
                    {driverData.name}
                  </h2>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={handleEditProfile}
                    className="h-6 w-6 p-0"
                  >
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{phoneNumber}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-warning fill-warning" />
                  <span className="font-semibold text-foreground">{driverData.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    ({driverData.totalDeliveries} deliveries)
                  </span>
                </div>
              </div>
              <Badge 
                className={`${isOnline ? 'bg-online' : 'bg-offline'} text-white`}
              >
                {isOnline ? 'Online' : 'Offline'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-gradient-success/10 border-success/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Total Earnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                ${driverData.totalEarnings.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-secondary/10 border-secondary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Deliveries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">
                {driverData.totalDeliveries}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-primary/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Hours Worked
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {driverData.hoursWorked}h
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-warning/10 border-warning/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Star className="h-4 w-4" />
                Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">
                {driverData.rating}★
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vehicle Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Vehicle Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Vehicle Type</span>
              <span className="font-medium">{driverData.vehicleType}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">License Number</span>
              <span className="font-medium">{driverData.licenseNumber}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Member Since</span>
              <span className="font-medium">{driverData.joinDate}</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full justify-start" 
            onClick={handleSettings}
          >
            <Settings className="h-4 w-4 mr-3" />
            Settings
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full justify-start" 
            onClick={handleHelp}
          >
            <HelpCircle className="h-4 w-4 mr-3" />
            Help & Support
          </Button>
          
          <Button 
            variant="destructive" 
            className="w-full justify-start" 
            onClick={onLogout}
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}