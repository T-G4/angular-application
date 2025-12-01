import { Component, ViewChild } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  @ViewChild(ProductListComponent) productList!: ProductListComponent;
  
  showCart: boolean = false;
  showCheckout: boolean = false;

  onSearchChange(query: string): void {
    if (this.productList) {
      this.productList.onSearchChange(query);
    }
  }

  onCartClick(): void {
    this.showCart = true;
  }

  closeCart(): void {
    this.showCart = false;
  }

  openCheckout(): void {
    this.showCheckout = true;
  }

  closeCheckout(): void {
    this.showCheckout = false;
  }
}