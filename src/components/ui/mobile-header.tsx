import { Bell, Menu, Wifi, WifiOff } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";
import { cn } from "@/lib/utils";

interface MobileHeaderProps {
  title: string;
  isOnline?: boolean;
  notificationCount?: number;
  onMenuClick?: () => void;
  onNotificationClick?: () => void;
}

export function MobileHeader({ 
  title, 
  isOnline = true, 
  notificationCount = 0,
  onMenuClick,
  onNotificationClick 
}: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-primary backdrop-blur-sm border-b border-white/10 shadow-lg">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onMenuClick}
            className="text-primary-foreground hover:bg-white/10"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-primary-foreground">{title}</h1>
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-online" />
              ) : (
                <WifiOff className="h-4 w-4 text-offline" />
              )}
              <span className={cn(
                "text-xs font-medium",
                isOnline ? "text-online" : "text-offline"
              )}>
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onNotificationClick}
            className="relative text-primary-foreground hover:bg-white/10"
          >
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <Badge 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-destructive text-destructive-foreground text-xs"
              >
                {notificationCount > 9 ? '9+' : notificationCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}