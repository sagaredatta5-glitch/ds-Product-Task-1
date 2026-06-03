import { Injectable } from '@angular/core';
import { Iprod, Ires } from '../model/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private editproduvt$ :Subject<Iprod> = new Subject<Iprod>()

  editobservable = this.editproduvt$ as Observable<Iprod>

productsArr:Array<Iprod> = [
  {
    id: 'P101',
    name: 'iPhone 16 Pro',
    content: 'Premium Apple smartphone with advanced camera and powerful performance.',
    price: 129999,
    imgUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'
  },
  {
    id: 'P102',
    name: 'Samsung Galaxy S25',
    content: 'Flagship Android phone with stunning display and excellent battery life.',
    price: 99999,
    imgUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500'
  },
  {
    id: 'P103',
    name: 'MacBook Pro',
    content: 'High-performance laptop designed for developers and creators.',
    price: 189999,
    imgUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
  },
  {
    id: 'P104',
    name: 'Sony WH-1000XM5',
    content: 'Wireless noise-cancelling headphones with premium sound quality.',
    price: 29999,
    imgUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
  },
  {
    id: 'P105',
    name: 'Apple Watch Ultra',
    content: 'Advanced smartwatch with fitness tracking and rugged design.',
    price: 79999,
    imgUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500'
  }
];

  constructor() { }

  oneditprod(pro:Iprod){
    this.editproduvt$.next(pro)
  }

fetchdata():Observable<Iprod[]>{
  return of(this.productsArr)
}

onaddproduct(prod:Iprod):Observable<Ires<Iprod>>{
  this.productsArr.push(prod)
  return of ({
    msg:`New Product Added Successfully!!!`,
    data:prod
  })
}

onremoveprod(pro:string):Observable<Ires<Iprod>>{
  let getindex = this.productsArr.findIndex(t=>t.id===pro)
  let rprod = this.productsArr.splice(getindex,1)
  return of ({
    msg:` Product Removed Successfully!!!`,
    data:rprod[0]
  })
}

onupdateprod(upro:Iprod):Observable<Ires<Iprod>>{
  let getindex = this.productsArr.findIndex(t=>t.id===upro.id)
  this.productsArr[getindex]=upro
  return of({
    msg:` Product Updated Successfully!!!`,
     data:upro
  })
}

}
