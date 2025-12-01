import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Red Roses Bouquet', category: 'Flowers', price: 49.99, image: '🌹', rating: 4.8, description: 'Beautiful bouquet of 12 red roses', reviews: 245 },
    { id: 2, name: 'Chocolate Truffle Cake', category: 'Cakes', price: 34.99, image: '🎂', rating: 4.9, description: 'Rich chocolate cake with truffle', reviews: 389 },
    { id: 3, name: 'Ferrero Rocher Box', category: 'Chocolates', price: 24.99, image: '🍫', rating: 4.7, description: 'Premium chocolate gift box', reviews: 156 },
    { id: 4, name: 'Orchid Plant', category: 'Plants', price: 39.99, image: '🌸', rating: 4.6, description: 'Elegant orchid in decorative pot', reviews: 98 },
    { id: 5, name: 'Mixed Flower Basket', category: 'Flowers', price: 59.99, image: '💐', rating: 4.8, description: 'Colorful assorted flowers', reviews: 312 },
    { id: 6, name: 'Black Forest Cake', category: 'Cakes', price: 29.99, image: '🍰', rating: 4.9, description: 'Classic black forest delight', reviews: 421 },
    { id: 7, name: 'Assorted Chocolates', category: 'Chocolates', price: 19.99, image: '🍬', rating: 4.5, description: 'Mix of premium chocolates', reviews: 187 },
    { id: 8, name: 'Bonsai Tree', category: 'Plants', price: 44.99, image: '🌳', rating: 4.7, description: 'Miniature bonsai plant', reviews: 134 },
    { id: 9, name: 'Sunflower Bouquet', category: 'Flowers', price: 44.99, image: '🌻', rating: 4.6, description: 'Bright sunflowers arrangement', reviews: 201 },
    { id: 10, name: 'Strawberry Cake', category: 'Cakes', price: 32.99, image: '🍓', rating: 4.8, description: 'Fresh strawberry cake', reviews: 278 },
    { id: 11, name: 'Lindt Chocolate Box', category: 'Chocolates', price: 29.99, image: '🎁', rating: 4.9, description: 'Premium Lindt assortment', reviews: 356 },
    { id: 12, name: 'Succulent Garden', category: 'Plants', price: 27.99, image: '🪴', rating: 4.5, description: 'Collection of succulents', reviews: 92 },
  ];

  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  public wishlist$ = this.wishlistSubject.asObservable();

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getCategories(): string[] {
    return ['All', ...Array.from(new Set(this.products.map(p => p.category)))];
  }

  toggleWishlist(product: Product): void {
    const currentWishlist = this.wishlistSubject.value;
    const index = currentWishlist.findIndex(item => item.id === product.id);
    
    if (index > -1) {
      currentWishlist.splice(index, 1);
    } else {
      currentWishlist.push(product);
    }
    
    this.wishlistSubject.next([...currentWishlist]);
  }

  isInWishlist(productId: number): boolean {
    return this.wishlistSubject.value.some(item => item.id === productId);
  }

  getWishlist(): Product[] {
    return this.wishlistSubject.value;
  }
}