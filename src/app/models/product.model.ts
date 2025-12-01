export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  description: string;
  reviews?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  deliveryDate: string;
  instructions: string;
}

export const DISCOUNT_CODES: { [key: string]: number } = {
  'GIFT10': 10,
  'SAVE20': 20,
  'WELCOME15': 15
};