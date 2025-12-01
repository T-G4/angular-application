import { Component, EventEmitter, Output } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() cartClick = new EventEmitter<void>();
  
  searchQuery: string = '';
  cartCount: number = 0;
  wishlistCount: number = 0;

  constructor(
    private cartService: CartService,
    private productService: ProductService
  ) {
    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });

    this.productService.wishlist$.subscribe(wishlist => {
      this.wishlistCount = wishlist.length;
    });
  }

  onSearchChange(): void {
    this.searchChange.emit(this.searchQuery);
  }

  onCartClick(): void {
    this.cartClick.emit();
  }
}