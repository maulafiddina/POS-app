import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader } from './ui/Card';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { useCart } from '../context/CartContext';

export const InventoryPanel: React.FC = () => {
  const { products, updateProductStock } = useCart();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newStock, setNewStock] = useState('');

  const handleUpdateStock = (productId: string) => {
    const stock = parseInt(newStock);
    if (!isNaN(stock) && stock >= 0) {
      updateProductStock(productId, stock);
      setEditingId(null);
      setNewStock('');
    }
  };

  const sortedProducts = [...products].sort((a, b) => a.stock - b.stock);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="bg-[#2563eb] text-white">
        <h2 className="text-lg font-semibold">Inventory Management</h2>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-3">
          {sortedProducts.map(product => {
            const isLowStock = product.stock <= 5;
            const isOutOfStock = product.stock === 0;

            return (
              <div
                key={product.id}
                className="p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{product.image}</span>
                    <div>
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                      <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                    </div>
                  </div>
                  <Badge
                    variant={isOutOfStock ? 'danger' : isLowStock ? 'warning' : 'success'}
                  >
                    {isOutOfStock ? 'Out of Stock' : isLowStock ? 'Low Stock' : 'In Stock'}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-600">Current Stock: </span>
                    <span className={`font-bold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                      {product.stock}
                    </span>
                  </div>

                  {editingId === product.id ? (
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        className="w-24"
                        min="0"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleUpdateStock(product.id)}
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setEditingId(null);
                          setNewStock('');
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setEditingId(product.id);
                        setNewStock(product.stock.toString());
                      }}
                    >
                      Update Stock
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
