import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import axios from 'axios';

@Component({
  selector: 'app-basket',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './basket.html',
  styleUrl: './basket.css'
})
export class Basket implements OnInit {
  cartItems: any[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.getCartItems();
  }

  getCartItems() {
    axios.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
      .then(response => {
        this.cartItems = response.data;
        this.cdr.detectChanges();
      })
      .catch(error => console.log(error));
  }

  increaseQty(item: any) {
    item.isUpdating = true;
    let newQty = item.quantity + 1;
    
    axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
      quantity: newQty,
      price: item.price,
      productId: item.product.id
    }).then(() => {
      item.quantity = newQty;
      item.isUpdating = false;
      this.cdr.detectChanges();
    }).catch(error => {
      console.log(error);
      item.isUpdating = false;
    });
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.isUpdating = true;
      let newQty = item.quantity - 1;

      axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
        quantity: newQty,
        price: item.price,
        productId: item.product.id
      }).then(() => {
        item.quantity = newQty;
        item.isUpdating = false;
        this.cdr.detectChanges();
      }).catch(error => {
        console.log(error);
        item.isUpdating = false;
      });
    }
  }

  deleteItem(productId: number) {
  axios.delete("https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/" + productId)
    .then(() => {
      this.getCartItems(); 
    })
    .catch(error => {
      console.log("წაშლის დროს მოხდა შეცდომა:", error);
      alert("პროდუქტის წაშლა ვერ მოხერხდა, ნახეთ კონსოლი (F12)");
    });
  }
}