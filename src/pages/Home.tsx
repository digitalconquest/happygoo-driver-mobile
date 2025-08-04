import { useState, useCallback } from "react";
import { MobileHeader } from "@/components/ui/mobile-header";
import { OrderCard, Order } from "@/components/ui/order-card";
import { Button } from "@/components/ui/button";
import { RefreshCw, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface HomeProps {
  isOnline: boolean;
  onToggleOnline: () => void;
}

export function Home({ isOnline, onToggleOnline }: HomeProps) {
  const { toast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD001',
      customerName: 'John Smith',
      deliveryAddress: '123 Main St, Downtown',
      pickupAddress: 'Pizza Palace, 5th Avenue',
      orderAmount: 45.50,
      deliveryFee: 8.00,
      estimatedTime: '25 min',
      distance: '2.3 km',
      status: 'available',
      items: ['Large Pepperoni Pizza', 'Garlic Bread', 'Coke']
    },
    {
      id: 'ORD002',
      customerName: 'Sarah Johnson',
      deliveryAddress: '456 Oak Street, Riverside',
      pickupAddress: 'Burger King, Mall Road',
      orderAmount: 32.75,
      deliveryFee: 6.50,
      estimatedTime: '18 min',
      distance: '1.8 km',
      status: 'available',
      items: ['Whopper Meal', 'Chicken Nuggets']
    },
    {
      id: 'ORD003',
      customerName: 'Mike Chen',
      deliveryAddress: '789 Pine Ave, Westside',
      pickupAddress: 'Sushi Express, Central Plaza',
      orderAmount: 67.25,
      deliveryFee: 12.00,
      estimatedTime: '35 min',
      distance: '4.1 km',
      status: 'available',
      items: ['Sushi Combo', 'Miso Soup', 'Green Tea']
    }
  ]);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
    toast({
      title: "Orders Refreshed",
      description: "Latest orders have been loaded",
    });
  }, [toast]);

  const handleAcceptOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: 'accepted' as const }
        : order
    ));
    toast({
      title: "Order Accepted",
      description: `Order #${orderId.slice(-4)} has been accepted`,
    });
  }, [toast]);

  const handleRejectOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
    toast({
      title: "Order Rejected",
      description: `Order #${orderId.slice(-4)} has been rejected`,
      variant: "destructive",
    });
  }, [toast]);

  const availableOrders = orders.filter(order => order.status === 'available');

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader 
        title="Available Orders" 
        isOnline={isOnline}
        notificationCount={3}
      />
      
      <div className="p-4 space-y-4">
        {/* Status Controls */}
        <div className="flex items-center justify-between bg-card rounded-lg p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-3 h-3 rounded-full",
              isOnline ? "bg-online animate-pulse" : "bg-offline"
            )} />
            <span className="font-medium text-foreground">
              {isOnline ? "You're Online" : "You're Offline"}
            </span>
          </div>
          <Button
            onClick={onToggleOnline}
            size="sm"
            className={cn(
              "transition-all duration-300",
              isOnline 
                ? "bg-gradient-success hover:shadow-glow" 
                : "bg-muted hover:bg-muted/80 text-muted-foreground"
            )}
          >
            {isOnline ? "Go Offline" : "Go Online"}
          </Button>
        </div>

        {/* Refresh Button */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">
            New Orders ({availableOrders.length})
          </h2>
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={cn(
              "h-4 w-4",
              isRefreshing && "animate-spin"
            )} />
            Refresh
          </Button>
        </div>

        {/* Orders List */}
        {!isOnline ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">You're Offline</h3>
            <p className="text-muted-foreground mb-4">
              Go online to start receiving delivery orders
            </p>
            <Button 
              onClick={onToggleOnline}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              Go Online
            </Button>
          </div>
        ) : availableOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No Orders Available</h3>
            <p className="text-muted-foreground mb-4">
              Pull to refresh or wait for new orders to appear
            </p>
            <Button 
              onClick={handleRefresh}
              variant="outline"
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Orders
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {availableOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAccept={handleAcceptOrder}
                onReject={handleRejectOrder}
                showActions={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}