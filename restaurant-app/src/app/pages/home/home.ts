import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import axios from 'axios';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  filteredProducts: any[] = [];

  selectedCategory: string = '';
  selectedSpiciness: string = '';
  isVegetarian: boolean = false;
  hasNuts: boolean = false;

  isClearDisabled: boolean = true;

  constructor(private cdr: ChangeDetectorRef) {} 

  ngOnInit() {
    this.getData();
    this.getCategories();
  }

  getData() {
    axios.get("https://restaurant.stepprojects.ge/api/Products/GetAll")
      .then(response => {
        this.products = response.data;
        this.filteredProducts = [...this.products];
        this.cdr.detectChanges();
      })
      .catch(error => console.log(error));
  }

  getCategories() {
    axios.get("https://restaurant.stepprojects.ge/api/Categories/GetAll")
      .then(response => {
        this.categories = response.data;
        this.cdr.detectChanges();
      })
      .catch(error => console.log(error));
  }

  applyFilters() {
    let tempProducts = [...this.products];

    if (this.selectedCategory) {
      tempProducts = tempProducts.filter(p => p.categoryId == Number(this.selectedCategory));
    }
    if (this.selectedSpiciness) {
      tempProducts = tempProducts.filter(p => p.spiciness == Number(this.selectedSpiciness));
    }
    if (this.isVegetarian) {
      tempProducts = tempProducts.filter(p => p.vegeterian === true || p.vegeterian === 1);
    }
    if (this.hasNuts) {
      tempProducts = tempProducts.filter(p => p.nuts === true || p.nuts === 1);
    }

    this.filteredProducts = tempProducts;
    this.isClearDisabled = false;
    this.cdr.detectChanges();
  }

  clearFilters() {
    this.selectedCategory = '';
    this.selectedSpiciness = '';
    this.isVegetarian = false;
    this.hasNuts = false;
    this.filteredProducts = [...this.products];
    this.isClearDisabled = true;
    this.cdr.detectChanges();
  }

  addToCart(product: any, event: Event) {
    const btn = event.target as HTMLButtonElement;
    btn.disabled = true;
    btn.textContent = "Adding...";

    axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
      quantity: 1,
      price: product.price,
      productId: product.id
    })
    .then(response => {
      btn.textContent = "Added";
      btn.style.backgroundColor = "#16C60C";
      btn.style.cursor = "default";
    })
    .catch(error => {
      console.log(error);
      btn.disabled = false;
      btn.textContent = "Add To Cart";
    });
  }
}