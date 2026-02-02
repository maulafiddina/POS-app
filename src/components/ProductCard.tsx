import React from 'react';
import type { Product } from '../types';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const isLowStock = product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  return (
    <Card className="h-full flex flex-col">
      <CardContent className="flex-1 flex flex-col p-4">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{product.image}</span>
          <div className="flex flex-col items-end gap-1">
            <Badge variant={isOutOfStock ? 'danger' : isLowStock ? 'warning' : 'success'}>
              {isOutOfStock ? 'Out of Stock' : isLowStock ? `Low Stock: ${product.stock}` : `Stock: ${product.stock}`}
            </Badge>
          </div>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <span className="text-xl font-bold text-[#2563eb]">${product.price.toFixed(2)}</span>
          <Button
            size="sm"
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
          >
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
