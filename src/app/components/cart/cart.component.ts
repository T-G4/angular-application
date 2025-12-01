import { Component, Output, EventEmitter } from '@angular/core';
import { CartItem } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  @Output() close = new EventEmitter<void>();
  @Output() checkout = new EventEmitter<void>();

  cartItems: CartItem[] = [];
  discountCode: string = '';
  
  constructor(public cartService: CartService) {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, delta: number): void {
    const item = this.cartItems.find(i => i.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + delta);
    }
  }

  applyDiscount(): void {
    const success = this.cartService.applyDiscountCode(this.discountCode);
    if (success) {
      alert(`Discount code applied! ${this.cartService.getDiscountPercentage()}% off`);
      this.discountCode = '';
    } else {
      alert('Invalid discount code');
    }
  }

  onClose(): void {
    this.close.emit();
  }

  onCheckout(): void {
    this.checkout.emit();
    this.close.emit();
  }

  get cartCount(): number {
    return this.cartService.getCartCount();
  }

  get subtotal(): number {
    return this.cartService.getSubtotal();
  }

  get discountAmount(): number {
    return this.cartService.getDiscountAmount();
  }

  get discountPercentage(): number {
    return this.cartService.getDiscountPercentage();
  }

  get total(): number {
    return this.cartService.getTotal();
  }
}