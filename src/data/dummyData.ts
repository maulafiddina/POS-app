import type { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'coffee', name: 'Coffee', icon: '☕' },
  { id: 'tea', name: 'Tea', icon: '🍵' },
  { id: 'smoothies', name: 'Smoothies', icon: '🥤' },
  { id: 'cold-drinks', name: 'Cold Drinks', icon: '🧊' },
  { id: 'pastries', name: 'Pastries', icon: '🥐' },
  { id: 'snacks', name: 'Snacks', icon: '🍪' },
];

export const products: Product[] = [
  // Coffee
  { id: '1', name: 'Espresso', price: 2.50, category: 'coffee', stock: 50, image: '☕', description: 'Strong and bold single shot' },
  { id: '2', name: 'Americano', price: 3.00, category: 'coffee', stock: 45, image: '☕', description: 'Espresso with hot water' },
  { id: '3', name: 'Latte', price: 4.00, category: 'coffee', stock: 40, image: '☕', description: 'Espresso with steamed milk' },
  { id: '4', name: 'Cappuccino', price: 4.00, category: 'coffee', stock: 35, image: '☕', description: 'Espresso with foam' },
  { id: '5', name: 'Mocha', price: 4.50, category: 'coffee', stock: 30, image: '☕', description: 'Chocolate coffee delight' },
  { id: '6', name: 'Macchiato', price: 3.50, category: 'coffee', stock: 25, image: '☕', description: 'Espresso with milk foam' },
  
  // Tea
  { id: '7', name: 'Green Tea', price: 2.50, category: 'tea', stock: 60, image: '🍵', description: 'Refreshing green tea' },
  { id: '8', name: 'Black Tea', price: 2.50, category: 'tea', stock: 55, image: '🍵', description: 'Classic black tea' },
  { id: '9', name: 'Earl Grey', price: 3.00, category: 'tea', stock: 40, image: '🍵', description: 'Tea with bergamot' },
  { id: '10', name: 'Chamomile', price: 3.00, category: 'tea', stock: 35, image: '🍵', description: 'Calming herbal tea' },
  { id: '11', name: 'Chai Latte', price: 4.00, category: 'tea', stock: 30, image: '🍵', description: 'Spiced milk tea' },
  { id: '12', name: 'Matcha', price: 5.00, category: 'tea', stock: 20, image: '🍵', description: 'Premium Japanese green tea' },
  
  // Smoothies
  { id: '13', name: 'Berry Blast', price: 5.50, category: 'smoothies', stock: 25, image: '🥤', description: 'Mixed berry smoothie' },
  { id: '14', name: 'Tropical', price: 5.50, category: 'smoothies', stock: 22, image: '🥤', description: 'Mango and pineapple' },
  { id: '15', name: 'Green Power', price: 6.00, category: 'smoothies', stock: 18, image: '🥤', description: 'Spinach and fruit blend' },
  { id: '16', name: 'Banana Oat', price: 5.00, category: 'smoothies', stock: 20, image: '🥤', description: 'Filling banana smoothie' },
  { id: '17', name: 'Protein Shake', price: 6.50, category: 'smoothies', stock: 15, image: '🥤', description: 'Chocolate protein boost' },
  
  // Cold Drinks
  { id: '18', name: 'Iced Coffee', price: 3.50, category: 'cold-drinks', stock: 40, image: '🧊', description: 'Chilled brewed coffee' },
  { id: '19', name: 'Iced Latte', price: 4.50, category: 'cold-drinks', stock: 35, image: '🧊', description: 'Cold espresso and milk' },
  { id: '20', name: 'Cold Brew', price: 4.00, category: 'cold-drinks', stock: 30, image: '🧊', description: 'Slow-steeped coffee' },
  { id: '21', name: 'Iced Tea', price: 2.50, category: 'cold-drinks', stock: 45, image: '🧊', description: 'Refreshing iced tea' },
  { id: '22', name: 'Lemonade', price: 3.00, category: 'cold-drinks', stock: 38, image: '🧊', description: 'Fresh squeezed lemonade' },
  { id: '23', name: 'Sparkling Water', price: 2.00, category: 'cold-drinks', stock: 50, image: '🧊', description: 'Carbonated refreshment' },
  
  // Pastries
  { id: '24', name: 'Croissant', price: 3.50, category: 'pastries', stock: 20, image: '🥐', description: 'Buttery French pastry' },
  { id: '25', name: 'Muffin', price: 3.00, category: 'pastries', stock: 25, image: '🥐', description: 'Fresh baked muffin' },
  { id: '26', name: 'Danish', price: 3.50, category: 'pastries', stock: 18, image: '🥐', description: 'Sweet fruit danish' },
  { id: '27', name: 'Scone', price: 3.00, category: 'pastries', stock: 22, image: '🥐', description: 'British style scone' },
  { id: '28', name: 'Cinnamon Roll', price: 4.00, category: 'pastries', stock: 15, image: '🥐', description: 'Sweet cinnamon treat' },
  { id: '29', name: 'Bagel', price: 2.50, category: 'pastries', stock: 30, image: '🥐', description: 'Fresh baked bagel' },
  
  // Snacks
  { id: '30', name: 'Cookie', price: 2.00, category: 'snacks', stock: 40, image: '🍪', description: 'Chocolate chip cookie' },
  { id: '31', name: 'Brownie', price: 3.00, category: 'snacks', stock: 25, image: '🍪', description: 'Chocolate fudge brownie' },
  { id: '32', name: 'Granola Bar', price: 2.50, category: 'snacks', stock: 35, image: '🍪', description: 'Healthy oat bar' },
  { id: '33', name: 'Chips', price: 2.00, category: 'snacks', stock: 50, image: '🍪', description: 'Crispy potato chips' },
  { id: '34', name: 'Fruit Cup', price: 3.50, category: 'snacks', stock: 20, image: '🍪', description: 'Fresh seasonal fruit' },
  { id: '35', name: 'Yogurt Parfait', price: 4.00, category: 'snacks', stock: 15, image: '🍪', description: 'Layered yogurt and granola' },
];
