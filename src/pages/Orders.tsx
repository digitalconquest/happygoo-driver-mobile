import { useState, useCallback } from "react";
import { MobileHeader } from "@/components/ui/mobile-header";
import { OrderCard, Order } from "@/components/ui/order-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface OrdersProps {
  isOnline: boolean;
}

export function Orders({ isOnline }: OrdersProps) {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD004',
      customerName: 'Alice Brown',
      deliveryAddress: '321 Elm Street, Northside',
      pickupAddress: 'Thai Garden, Market Square',
      orderAmount: 28.90,
      deliveryFee: 5.50,
      estimatedTime: '22 min',
      distance: '1.9 km',
      status: 'accepted',
      items: ['Pad Thai', 'Tom Yum Soup', 'Spring Rolls']
    },
    {
      id: 'ORD005',
      customerName: 'Robert Wilson',
      deliveryAddress: '654 Maple Drive, Southside',
      pickupAddress: 'Italian Bistro, Little Italy',
      orderAmount: 52.30,
      deliveryFee: 9.00,
      estimatedTime: '28 min',
      distance: '3.2 km',
      status: 'picked_up',
      items: ['Lasagna', 'Caesar Salad', 'Tiramisu']
    },
    {
      id: 'ORD006',
      customerName: 'Emma Davis',
      deliveryAddress: '987 Cedar Lane, Eastside',
      pickupAddress: 'Coffee & More, Downtown',
      orderAmount: 15.75,
      deliveryFee: 4.00,
      estimatedTime: '15 min',
      distance: '1.2 km',
      status: 'completed',
      items: ['Cappuccino', 'Blueberry Muffin']
    },
    {
      id: 'ORD007',
      customerName: 'David Miller',
      deliveryAddress: '147 Birch Street, Hillside',
      pickupAddress: 'Subway, Shopping Center',
      orderAmount: 19.45,
      deliveryFee: 4.50,
      estimatedTime: '18 min',
      distance: '1.5 km',
      status: 'completed',
      items: ['Subway Sandwich', 'Cookies', 'Soft Drink']
    }
  ]);

  const handleCompleteOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: 'completed' as const }
        : order
    ));
    toast({
      title: "Order Completed",
      description: `Order #${orderId.slice(-4)} has been marked as completed`,
    });
  }, [toast]);

  const handleCancelOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: 'cancelled' as const }
        : order
    ));
    toast({
      title: "Order Cancelled",
      description: `Order #${orderId.slice(-4)} has been cancelled`,
      variant: "destructive",
    });
  }, [toast]);

  const activeOrders = orders.filter(order => 
    order.status === 'accepted' || order.status === 'picked_up'
  );
  const completedOrders = orders.filter(order => 
    order.status === 'completed'
  );
  const cancelledOrders = orders.filter(order => 
    order.status === 'cancelled'
  );

  const EmptyState = ({ icon: Icon, title, description }: {
    icon: React.ComponentType<any>;
    title: string;
    description: string;
  }) => (
    <div className="text-center py-12">
      <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader 
        title="My Orders" 
        isOnline={isOnline}
        notificationCount={1}
      />
      
      <div className="p-4">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="active" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Active ({activeOrders.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Completed
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeOrders.length === 0 ? (
              <EmptyState
                icon={Package}
                title="No Active Orders"
                description="You don't have any active orders at the moment"
              />
            ) : (
              activeOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onComplete={handleCompleteOrder}
                  onCancel={handleCancelOrder}
                  showActions={true}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedOrders.length === 0 ? (
              <EmptyState
                icon={CheckCircle}
                title="No Completed Orders"
                description="Completed orders will appear here"
              />
            ) : (
              completedOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  showActions={false}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {[...completedOrders, ...cancelledOrders].length === 0 ? (
              <EmptyState
                icon={Clock}
                title="No Order History"
                description="Your order history will appear here"
              />
            ) : (
              [...completedOrders, ...cancelledOrders]
                .sort((a, b) => b.id.localeCompare(a.id))
                .map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    showActions={false}
                  />
                ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}