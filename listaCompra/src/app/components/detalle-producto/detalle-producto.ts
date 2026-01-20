import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { Producto } from '../../models/producto.model';
import { ListaCompraService } from '../../services/listaCompraService';

@Component({
  selector: 'app-detalle-producto',
  standalone: false,
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
  providers: [ListaCompraService]
})
export class DetalleProducto implements OnInit {

  public datosProducto!:Producto;

  constructor(
    private _listaCompraService : ListaCompraService,
    private cdr:ChangeDetectorRef,
    private route:ActivatedRoute
  ){}

  ngOnInit(): void {
      const id = String(this.route.snapshot.paramMap.get('id'));
      this.cargarDetalle(id);
  }

  cargarDetalle(id:string){
  this._listaCompraService.getProducto(id).subscribe({
    next: (response) => {
      console.log('OK getProducto:', response);
      this.datosProducto = response;
    },
    error: (err: HttpErrorResponse) => {
      console.error('FALLA getProducto');
      console.error('status:', err.status);
      console.error('statusText:', err.statusText);
      console.error('url:', err.url);
      console.error('message:', err.message);
      console.error('error body:', err.error);
      }
    });
  }



}
