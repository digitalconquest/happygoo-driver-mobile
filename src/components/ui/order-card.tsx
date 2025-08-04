import { Button } from "./button";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader } from "./card";
import { MapPin, Clock, DollarSign, Package } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Order {
  id: string;
  customerName: string;
  deliveryAddress: string;
  pickupAddress: string;
  orderAmount: number;
  deliveryFee: number;
  estimatedTime: string;
  distance: string;
  status: 'available' | 'accepted' | 'picked_up' | 'completed' | 'cancelled';
  items: string[];
}

interface OrderCardProps {
  order: Order;
  onAccept?: (orderId: string) => void;
  onReject?: (orderId: string) => void;
  onCancel?: (orderId: string) => void;
  onComplete?: (orderId: string) => void;
  showActions?: boolean;
}

const statusConfig = {
  available: { color: 'bg-pending', text: 'Available' },
  accepted: { color: 'bg-secondary', text: 'Accepted' },
  picked_up: { color: 'bg-warning', text: 'Picked Up' },
  completed: { color: 'bg-completed', text: 'Completed' },
  cancelled: { color: 'bg-cancelled', text: 'Cancelled' },
};

export function OrderCard({ 
  order, 
  onAccept, 
  onReject, 
  onCancel, 
  onComplete,
  showActions = true 
}: OrderCardProps) {
  const statusInfo = statusConfig[order.status];

  return (
    <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card transition-all duration-300 hover:shadow-primary/20 hover:scale-[1.02]">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">Order #{order.id.slice(-4)}</span>
          </div>
          <Badge 
            className={cn(
              "text-white border-none",
              statusInfo.color
            )}
          >
            {statusInfo.text}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">Customer: {order.customerName}</p>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">Pickup</p>
              <p className="text-xs text-muted-foreground truncate">{order.pickupAddress}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">Delivery</p>
              <p className="text-xs text-muted-foreground truncate">{order.deliveryAddress}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm bg-muted/50 rounded-lg p-2">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{order.estimatedTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{order.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4 text-success" />
            <span className="font-semibold text-success">${order.deliveryFee}</span>
          </div>
        </div>

        {showActions && (
          <div className="pt-2">
            {order.status === 'available' && (
              <div className="flex gap-2">
                <Button 
                  onClick={() => onReject?.(order.id)}
                  variant="outline" 
                  size="sm" 
                  className="flex-1 border-destructive/20 text-destructive hover:bg-destructive/10"
                >
                  Reject
                </Button>
                <Button 
                  onClick={() => onAccept?.(order.id)}
                  className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  Accept
                </Button>
              </div>
            )}
            
            {order.status === 'accepted' && (
              <div className="flex gap-2">
                <Button 
                  onClick={() => onCancel?.(order.id)}
                  variant="outline" 
                  size="sm" 
                  className="flex-1 border-warning/20 text-warning hover:bg-warning/10"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={() => onComplete?.(order.id)}
                  className="flex-1 bg-gradient-success hover:shadow-glow transition-all duration-300"
                >
                  Complete
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}