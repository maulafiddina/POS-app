import React, { useState } from 'react';
import { CartItem } from './CartItem';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardFooter } from './ui/Card';
import { useCart } from '../context/CartContext';
import { CheckoutForm } from './CheckoutForm';
import { ReceiptView } from './ReceiptView';
import type { Order } from '../types';

export const CartPanel: React.FC = () => {
  const { cart, cartTotal, itemCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const handleCheckoutComplete = (order: Order) => {
    setCompletedOrder(order);
    setShowCheckout(false);
  };

  const handleCloseReceipt = () => {
    setCompletedOrder(null);
  };

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  if (completedOrder) {
    return (
      <ReceiptView 
        order={completedOrder} 
        onClose={handleCloseReceipt}
      />
    );
  }

  if (showCheckout) {
    return (
      <CheckoutForm 
        onCancel={() => setShowCheckout(false)}
        onComplete={handleCheckoutComplete}
      />
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="bg-[#2563eb] text-white">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Shopping Cart</h2>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
            {itemCount} items
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <span className="text-6xl mb-4">🛒</span>
            <p>Your cart is empty</p>
            <p className="text-sm">Add items to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        )}
      </CardContent>

      {cart.length > 0 && (
        <CardFooter className="flex-col gap-4 border-t">
          <div className="w-full space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
              <span>Total</span>
              <span className="text-[#2563eb]">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-2 w-full">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={clearCart}
            >
              Clear
            </Button>
            <Button
              className="flex-1 bg-[#2563eb]"
              onClick={() => setShowCheckout(true)}
            >
              Checkout
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};
