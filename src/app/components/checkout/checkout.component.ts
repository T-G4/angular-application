import { Component, Output, EventEmitter } from '@angular/core';
import { CheckoutData, CartItem } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  @Output() close = new EventEmitter<void>();

  checkoutData: CheckoutData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    deliveryDate: '',
    instructions: ''
  };

  cartItems: CartItem[] = [];

  constructor(public cartService: CartService) {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });
  }

  onSubmit(): void {
    if (!this.checkoutData.firstName || !this.checkoutData.email || 
        !this.checkoutData.phone || !this.checkoutData.address) {
      alert('Please fill in all required fields');
      return;
    }

    alert('Order placed successfully! 🎉');
    this.cartService.clearCart();
    this.close.emit();
  }

  onClose(): void {
    this.close.emit();
  }

  get subtotal(): number {
    return this.cartService.getSubtotal();
  }

  get discountAmount(): number {
    return this.cartService.getDiscountAmount();
  }

  get total(): number {
    return this.cartService.getTotal();
  }
}