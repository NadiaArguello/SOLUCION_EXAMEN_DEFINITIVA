import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { Producto } from '../../models/producto.model';
import { ListaCompraService } from '../../services/listaCompraService';

@Component({
  selector: 'app-formulario-producto',
  standalone: false,
  templateUrl: './formulario-producto.html',
  styleUrl: './formulario-producto.css',
  providers: [ListaCompraService]
})
export class FormularioProducto {

  public productoNuevo:Producto={
    id:'',
    tipo:'',
    marca:'',
    cantidad:0
  }

  constructor(
    private _listaCompraService : ListaCompraService,
    private cdr:ChangeDetectorRef,
    private router:Router
  ){}

  crearProducto():void{
    const datosProducto = {
      tipo: this.productoNuevo.tipo,
      marca: this.productoNuevo.marca,
      cantidad: this.productoNuevo.cantidad
    };

    this._listaCompraService.postProducto(datosProducto).subscribe({
      next:(response) => {
        this.router.navigate(['/']);
      },
      error:(error)=>{
        console.error('Error al crear el producto', error);
      }
    })
  }

}

