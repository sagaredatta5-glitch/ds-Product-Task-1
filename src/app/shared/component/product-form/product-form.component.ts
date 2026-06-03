import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iprod } from '../../model/product';
import { ProductsService } from '../../service/products.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  geteditobj!:Iprod
  isineditmode:boolean=false
  @ViewChild('prodform') prodform!:NgForm
  constructor(private _proservice:ProductsService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
this._proservice.editobservable
.subscribe({
  next:data=>{
    this.prodform.form.patchValue(data)
    this.isineditmode=true
    this.geteditobj=data
  }
})

  }


  onsubmit(){
    if(this.prodform.valid){
      let productobj:Iprod={
        ...this.prodform.value,
        id:Date.now().toString()
      }
this._proservice.onaddproduct(productobj)
.subscribe({
  next:data=>{
    this._snackbar.opensnackbar(data.msg)
    this.prodform.reset()
  },
  error:err=>{
    console.log(err);
    
  }
})
    }
  }

  onupdate(){
    if(this.prodform.valid){
      let updatedobj:Iprod={
        ...this.prodform.value,
        id:this.geteditobj.id
      }
      this._proservice.onupdateprod(updatedobj)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
          this.prodform.reset()
          this.isineditmode=false
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
  }

}
