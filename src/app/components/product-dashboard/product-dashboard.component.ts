import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss'],
})
export class ProductDashboardComponent {
  products: Product[] = [
    { id: 1, name: 'Laptop', price: 1200, stock: 10 },
    { id: 2, name: 'Mouse', price: 25, stock: 50 },
    { id: 3, name: 'Teclado', price: 45, stock: 30 },
  ];

  showModal = false;
  productForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      stock: [0],
    });
  }

  toggleModal() {
    this.showModal = !this.showModal;
    if (!this.showModal) this.productForm.reset();
  }

  addProduct() {
    if (this.productForm.valid) {
      const newProduct: Product = {
        id: Date.now(),
        ...this.productForm.value,
      };
      this.products.push(newProduct);
      this.toggleModal();
    }
  }

  deleteProduct(id: number) {
    this.products = this.products.filter((p) => p.id !== id);
  }
}
