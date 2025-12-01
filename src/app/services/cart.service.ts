import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Product, DISCOUNT_CODES } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  private discountSubject = new BehaviorSubject<number>(0);
  public discount$ = this.discountSubject.asObservable();

  constructor() { }

  addToCart(product: Product): void {
    const currentCart = this.cartItemsSubject.value;
    const existingItem = currentCart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
      this.cartItemsSubject.next([...currentCart]);
    } else {
      const newItem: CartItem = { ...product, quantity: 1 };
      this.cartItemsSubject.next([...currentCart, newItem]);
    }
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartItemsSubject.value;
    this.cartItemsSubject.next(currentCart.filter(item => item.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = this.cartItemsSubject.value;
    const item = currentCart.find(item => item.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.cartItemsSubject.next([...currentCart]);
      }
    }
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  getCartCount(): number {
    return this.cartItemsSubject.value.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal(): number {
    return this.cartItemsSubject.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getDiscountAmount(): number {
    const subtotal = this.getSubtotal();
    return (subtotal * this.discountSubject.value) / 100;
  }

  getTotal(): number {
    return this.getSubtotal() - this.getDiscountAmount();
  }

  applyDiscountCode(code: string): boolean {
    const discount = DISCOUNT_CODES[code.toUpperCase()];
    if (discount) {
      this.discountSubject.next(discount);
      return true;
    }
    return false;
  }

  getDiscountPercentage(): number {
    return this.discountSubject.value;
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.discountSubject.next(0);
  }
}