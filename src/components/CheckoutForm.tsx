import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardFooter } from './ui/Card';
import { Input } from './ui/Input';
import { useCart } from '../context/CartContext';
import type { Order } from '../types';

interface CheckoutFormProps {
  onCancel: () => void;
  onComplete: (order: Order) => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ onCancel, onComplete }) => {
  const { cartTotal, completeOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'wallet'>('cash');
  const [cashReceived, setCashReceived] = useState('');

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;
  const cashReceivedNum = parseFloat(cashReceived) || 0;
  const change = cashReceivedNum - total;

  const handleComplete = () => {
    const order = completeOrder(paymentMethod);
    onComplete(order);
  };

  const isValid = paymentMethod !== 'cash' || change >= 0;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="bg-[#2563eb] text-white">
        <h2 className="text-lg font-semibold">Checkout</h2>
      </CardHeader>

      <CardContent className="flex-1 space-y-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-3">Payment Method</h3>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                paymentMethod === 'cash'
                  ? 'border-[#2563eb] bg-blue-50 text-[#2563eb]'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">💵</div>
              <div className="font-medium">Cash</div>
            </button>
            
            <button
              onClick={() => setPaymentMethod('card')}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                paymentMethod === 'card'
                  ? 'border-[#2563eb] bg-blue-50 text-[#2563eb]'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">💳</div>
              <div className="font-medium">Card</div>
            </button>
            
            <button
              onClick={() => setPaymentMethod('wallet')}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                paymentMethod === 'wallet'
                  ? 'border-[#2563eb] bg-blue-50 text-[#2563eb]'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">📱</div>
              <div className="font-medium">Wallet</div>
            </button>
          </div>
        </div>

        {paymentMethod === 'cash' && (
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Cash Payment</h3>
            <Input
              type="number"
              label="Amount Received"
              placeholder="Enter amount..."
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
            />
            {change >= 0 && (
              <div className="mt-3 p-3 bg-green-50 text-green-700 rounded-lg">
                <div className="flex justify-between">
                  <span>Change Due:</span>
                  <span className="font-bold">${change.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="pt-4 border-t">
          <div className="space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
              <span>Total Due</span>
              <span className="text-[#2563eb]">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 border-t">
        <Button variant="secondary" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          className="flex-1 bg-[#2563eb]"
          onClick={handleComplete}
          disabled={!isValid}
        >
          Complete Order
        </Button>
      </CardFooter>
    </Card>
  );
};
