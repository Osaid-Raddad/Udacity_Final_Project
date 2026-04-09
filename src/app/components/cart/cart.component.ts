import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  onRemoveItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  onUpdateQuantity(productId: number, event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    this.cartService.updateQuantity(productId, value);
  }

  get quantities(): number[] {
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  }
}
