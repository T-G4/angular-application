import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  @Input() product!: Product;
  @Output() close = new EventEmitter<void>();

  constructor(
    private cartService: CartService,
    private productService: ProductService
  ) {}

  addToCart(): void {
    this.cartService.addToCart(this.product);
    this.close.emit();
  }

  toggleWishlist(): void {
    this.productService.toggleWishlist(this.product);
  }

  isInWishlist(): boolean {
    return this.productService.isInWishlist(this.product.id);
  }

  onClose(): void {
    this.close.emit();
  }
}