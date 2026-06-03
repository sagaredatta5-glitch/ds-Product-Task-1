import { Component, OnInit } from '@angular/core';
import { Iprod } from '../../model/product';
import { ProductsService } from '../../service/products.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  productarry:Array<Iprod>=[]
  constructor(private _productservice:ProductsService,private _snackbar:SnackbarService,private _matdilog:MatDialog) { }

  ngOnInit(): void {
this._productservice.fetchdata()
.subscribe({
  next:data=>{
    this.productarry=data
  },
  error:err=>{
    console.log(err);
    
  }
})
  }

  onremove(pro:string){

    let configmat = new MatDialogConfig()
    configmat.width='400px',
    configmat.data=`Are You Sure Remove Product`,
    configmat.disableClose=true


let matdilog = this._matdilog.open(GetconfirmationComponent,configmat)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this._productservice.onremoveprod(pro)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err)
      }
    })
  }
})


    
  }

  onedit(epro:Iprod){

    this._productservice.oneditprod(epro)
  }

}
