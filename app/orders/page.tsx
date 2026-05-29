'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Package, MapPin, Calendar, DollarSign, ChevronRight } from 'lucide-react';

interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  items: number;
  estimatedDelivery: string;
  trackingId?: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-1715509234567',
    date: '2026-05-10',
    total: 2499,
    status: 'delivered',
    items: 3,
    estimatedDelivery: '2026-05-15',
    trackingId: 'TRK-123456789',
  },
  {
    id: 'ORD-1715422834567',
    date: '2026-05-05',
    total: 1899,
    status: 'shipped',
    items: 2,
    estimatedDelivery: '2026-05-12',
    trackingId: 'TRK-987654321',
  },
  {
    id: 'ORD-1715336434567',
    date: '2026-04-28',
    total: 3499,
    status: 'confirmed',
    items: 5,
    estimatedDelivery: '2026-05-08',
    trackingId: 'TRK-555666777',
  },
];

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'shipped':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const getStatusSteps = (status: Order['status']) => {
    const steps = ['confirmed', 'shipped', 'delivered'];
    const currentIdx = steps.indexOf(status);
    return steps.map((step, idx) => ({
      label: step.charAt(0).toUpperCase() + step.slice(1),
      completed: idx <= currentIdx,
      current: idx === currentIdx,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">My Orders</h1>
          <p className="text-muted-foreground">Track and manage all your orders in one place</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {mockOrders.length === 0 ? (
          <div className="bg-white rounded-lg border border-border p-12 text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No Orders Yet</h2>
            <p className="text-muted-foreground mb-6">You haven&apos;t placed any orders yet. Start shopping now!</p>
            <Button asChild>
              <Link href="/shop">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Orders List */}
            <div className="lg:col-span-2 space-y-4">
              {mockOrders.map(order => (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-foreground">{order.id}</h3>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Items</p>
                      <p className="text-lg font-bold text-foreground">{order.items}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Total</p>
                      <p className="text-lg font-bold text-primary">₹{order.total}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Est. Delivery</p>
                      <p className="text-lg font-bold text-foreground">{new Date(order.estimatedDelivery).getDate()} May</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <p className="text-sm text-muted-foreground">Track your order</p>
                    <ChevronRight className="text-primary" size={20} />
                  </div>
                </div>
              ))}
            </div>

            {/* Order Details */}
            <div>
              {selectedOrder ? (
                <div className="bg-white rounded-lg border border-border p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-foreground mb-4">Order Details</h2>

                  <div className="space-y-4 mb-6 pb-6 border-b border-border">
                    <div className="flex items-start gap-3">
                      <Package className="text-primary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="font-mono font-bold text-foreground">{selectedOrder.id}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="text-primary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Order Date</p>
                        <p className="font-semibold text-foreground">{selectedOrder.date}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="text-primary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Est. Delivery</p>
                        <p className="font-semibold text-foreground">{selectedOrder.estimatedDelivery}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <DollarSign className="text-primary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Amount</p>
                        <p className="text-2xl font-bold text-primary">₹{selectedOrder.total}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tracking Steps */}
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-foreground mb-4">Delivery Status</h3>
                    <div className="space-y-3">
                      {getStatusSteps(selectedOrder.status).map((step, idx) => (
                        <div key={step.label} className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            step.completed ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
                          }`}>
                            {step.completed ? '✓' : idx + 1}
                          </div>
                          <div className="flex-1">
                            <p className={`font-semibold ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {step.label}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedOrder.trackingId && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <p className="text-xs text-blue-600 font-semibold mb-1">TRACKING ID</p>
                      <p className="font-mono font-bold text-blue-900">{selectedOrder.trackingId}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/shop">Continue Shopping</Link>
                    </Button>
                    <Button asChild className="w-full bg-primary hover:bg-primary/90">
                      <Link href="/contact">Contact Support</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-muted rounded-lg border border-border p-6 text-center sticky top-24">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Select an order to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
