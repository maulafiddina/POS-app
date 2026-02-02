import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader } from './ui/Card';
import { useCart } from '../context/CartContext';
import { ReceiptView } from './ReceiptView';
import type { Order } from '../types';

export const OrderHistory: React.FC = () => {
  const { orders } = useCart();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  if (selectedOrder) {
    return (
      <div className="h-full">
        <Button
          variant="ghost"
          onClick={() => setSelectedOrder(null)}
          className="mb-4"
        >
          ← Back to History
        </Button>
        <ReceiptView
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      </div>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="bg-[#2563eb] text-white">
        <h2 className="text-lg font-semibold">Order History</h2>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <span className="text-6xl mb-4">📋</span>
            <p>No orders yet</p>
            <p className="text-sm">Complete a sale to see it here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-medium text-gray-900">{order.id}</span>
                    <p className="text-sm text-gray-500">
                      {order.timestamp.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-[#2563eb]">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs capitalize">
                    {order.paymentMethod}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
