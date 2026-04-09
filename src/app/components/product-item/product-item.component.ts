import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, SlicePipe } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-item',
  imports: [RouterLink, FormsModule, CurrencyPipe, SlicePipe],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.css',
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<{ product: Product; quantity: number }>();

  selectedQuantity = 1;
  quantities = [1, 2, 3, 4, 5];

  onQuantityChange(value: number): void {
    this.selectedQuantity = Number(value);
  }

  onAddToCart(): void {
    this.addToCart.emit({ product: this.product, quantity: this.selectedQuantity });
    this.selectedQuantity = 1;
  }
}
