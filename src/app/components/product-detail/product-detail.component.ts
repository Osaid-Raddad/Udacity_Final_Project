import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit {
  product$!: Observable<Product | undefined>;
  selectedQuantity = 1;
  quantities = [1, 2, 3, 4, 5];
  notification = '';
  notificationVisible = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product$ = this.productService.getProduct(id);
  }

  onQuantityChange(value: number): void {
    this.selectedQuantity = Number(value);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product, this.selectedQuantity);
    this.showNotification(
      `${this.selectedQuantity} × ${product.name} added to cart!`
    );
    this.selectedQuantity = 1;
  }

  private showNotification(message: string): void {
    this.notification = message;
    this.notificationVisible = true;
    setTimeout(() => {
      this.notificationVisible = false;
    }, 3000);
  }
}
