import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() viewDetails = new EventEmitter<Product>();

  constructor(
    private cartService: CartService,
    private productService: ProductService
  ) {}

  addToCart(): void {
    this.cartService.addToCart(this.product);
  }

  toggleWishlist(): void {
    this.productService.toggleWishlist(this.product);
  }

  isInWishlist(): boolean {
    return this.productService.isInWishlist(this.product.id);
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.product);
  }
}