import React from 'react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardFooter } from './ui/Card';
import type { Order } from '../types';

interface ReceiptViewProps {
  order: Order;
  onClose: () => void;
}

export const ReceiptView: React.FC<ReceiptViewProps> = ({ order, onClose }) => {
  const tax = order.total * 0.08 / 1.08;
  const subtotal = order.total - tax;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="bg-green-500 text-white text-center">
        <div className="text-4xl mb-2">✓</div>
        <h2 className="text-lg font-semibold">Order Complete!</h2>
        <p className="text-sm opacity-90">{order.id}</p>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto">
        <div className="text-center mb-6">
          <p className="text-gray-500 text-sm">
            {order.timestamp.toLocaleString()}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <div>
                <span className="font-medium">{item.name}</span>
                <span className="text-gray-500 ml-2">×{item.quantity}</span>
              </div>
              <span className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
            <span>Total Paid</span>
            <span className="text-[#2563eb]">${order.total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-medium capitalize">{order.paymentMethod}</span>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-gray-600 text-sm">Thank you for your purchase!</p>
          <p className="text-gray-400 text-xs mt-1">Please come again</p>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 border-t print:hidden">
        <Button variant="secondary" className="flex-1" onClick={handlePrint}>
          Print Receipt
        </Button>
        <Button className="flex-1 bg-[#2563eb]" onClick={onClose}>
          New Order
        </Button>
      </CardFooter>
    </Card>
  );
};
