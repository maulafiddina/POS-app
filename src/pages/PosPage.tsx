import React, { useState } from 'react';
import { ProductGrid } from '../components/ProductGrid';
import { CartPanel } from '../components/CartPanel';
import { OrderHistory } from '../components/OrderHistory';
import { InventoryPanel } from '../components/InventoryPanel';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';

type ViewState = 'pos' | 'history' | 'inventory';

export const PosPage: React.FC = () => {
  const { addToCart } = useCart();
  const [currentView, setCurrentView] = useState<ViewState>('pos');

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-[#2563eb] text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-3xl">☕</span>
            <div>
              <h1 className="text-xl font-bold">BrewPOS</h1>
              <p className="text-sm opacity-80">Beverage Point of Sale</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={currentView === 'pos' ? 'primary' : 'ghost'}
              onClick={() => setCurrentView('pos')}
              className={currentView === 'pos' ? 'bg-white text-[#2563eb]' : 'text-white hover:bg-white/20'}
            >
              🛒 POS
            </Button>
            <Button
              variant={currentView === 'history' ? 'primary' : 'ghost'}
              onClick={() => setCurrentView('history')}
              className={currentView === 'history' ? 'bg-white text-[#2563eb]' : 'text-white hover:bg-white/20'}
            >
              📋 Orders
            </Button>
            <Button
              variant={currentView === 'inventory' ? 'primary' : 'ghost'}
              onClick={() => setCurrentView('inventory')}
              className={currentView === 'inventory' ? 'bg-white text-[#2563eb]' : 'text-white hover:bg-white/20'}
            >
              📦 Inventory
            </Button>
            <div className="ml-4 pl-4 border-l border-white/30 text-right">
              <p className="text-sm opacity-80">{new Date().toLocaleDateString()}</p>
              <p className="text-lg font-semibold">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-hidden">
        <div className="h-full max-w-[1920px] mx-auto">
          {currentView === 'pos' && (
            <div className="h-full grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Product Catalog - 3 columns */}
              <div className="lg:col-span-3 h-full overflow-hidden bg-white rounded-xl shadow-sm">
                <div className="h-full p-4">
                  <ProductGrid onAddToCart={addToCart} />
                </div>
              </div>

              {/* Cart Panel - 2 columns */}
              <div className="lg:col-span-2 h-full overflow-hidden">
                <CartPanel />
              </div>
            </div>
          )}

          {currentView === 'history' && (
            <div className="h-full max-w-4xl mx-auto">
              <OrderHistory />
            </div>
          )}

          {currentView === 'inventory' && (
            <div className="h-full max-w-4xl mx-auto">
              <InventoryPanel />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
