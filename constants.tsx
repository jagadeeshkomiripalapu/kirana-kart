import { CategoryType, Product, Shop, Partner } from './types';

export const UNITS = [
  '100gm', '250gm', '500gm', '1kg', '2kg', '5kg', '25kg', '200ml', '500ml', '1 lit', '2lit', '5 lit'
];

export const INITIAL_SHOPS: Shop[] = [
  { id: 'g1', name: 'Venkat Kirana', category: CategoryType.GROCERY, image: 'https://picsum.photos/seed/shop1/400/300', address: 'Main Road, Venkat Nagar' },
  { id: 'g2', name: 'Srinivas Kirana', category: CategoryType.GROCERY, image: 'https://picsum.photos/seed/shop2/400/300', address: 'Market Street, Near Clock Tower' },
  { id: 'v1', name: 'Eluru Road Raitu Bazar', category: CategoryType.VEGETABLE, image: 'https://picsum.photos/seed/market1/400/300', address: 'Eluru Road, RR Peta' },
  { id: 'v2', name: 'DNR complex market', category: CategoryType.VEGETABLE, image: 'https://picsum.photos/seed/market2/400/300', address: 'DNR College Road' },
  { id: 'd_hub', name: 'Dairy Fresh Hub', category: CategoryType.DAIRY, image: 'https://picsum.photos/seed/dairyhub/400/300', address: 'Industrial Estate, Phase 1' },
];

export const INITIAL_PRODUCTS: Product[] = [
  { 
    id: 'd1', name: 'Organic Milk', category: CategoryType.DAIRY, shopId: 'd_hub', image: 'https://picsum.photos/seed/milk1/200',
    brands: [{ id: 'b1', name: 'Jersey' }, { id: 'b2', name: 'Heritage' }],
    availableUnits: ['200ml', '500ml', '1 lit'],
    unitPrices: {
      'b1': { '200ml': 15, '500ml': 35, '1 lit': 68 },
      'b2': { '200ml': 18, '500ml': 38, '1 lit': 72 }
    }
  },
  { 
    id: 'gr1', name: 'Sona Masoori Rice', category: CategoryType.GROCERY, shopId: 'g1',
    brands: [{ id: 'b3', name: 'Fortune' }, { id: 'b4', name: 'India Gate' }],
    availableUnits: ['1kg', '5kg', '25kg'],
    unitPrices: {
      'b3': { '1kg': 60, '5kg': 280, '25kg': 1350 },
      'b4': { '1kg': 85, '5kg': 410, '25kg': 1950 }
    }
  },
  { 
    id: 'v_e1', name: 'Tomato', category: CategoryType.VEGETABLE, shopId: 'v1',
    brands: [{ id: 'local', name: 'Local Farm' }],
    availableUnits: ['250gm', '500gm', '1kg'],
    unitPrices: {
      'local': { '250gm': 15, '500gm': 25, '1kg': 45 }
    }
  }
];

export const INITIAL_PARTNERS: Partner[] = [
  { id: 'p1', name: 'Ravi Kumar', phone: '9876543210', email: 'ravi@kiranakart.com', password: 'p1', assignedOrders: [] },
  { id: 'p2', name: 'Suresh Babu', phone: '9876543211', email: 'suresh@kiranakart.com', password: 'p2', assignedOrders: [] },
];

export const ADMIN_CREDENTIALS = {
  email: 'jagadeeshkomiripalepus@gmail.com',
  password: 'jaga44555'
};