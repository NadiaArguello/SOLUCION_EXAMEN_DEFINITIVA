import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { ListaCompraService } from '../../services/listaCompraService';

@Component({
  selector: 'app-lista-compra',
  standalone: false,
  templateUrl: './lista-compra.html',
  styleUrl: './lista-compra.css',
  providers: [ListaCompraService]
})
export class ListaCompra implements OnInit {

  public listaProductos: Producto[]=[];
  public listaFiltrada: Producto[]=[];

  public filtroProducto:string='';
  public filtroMarca:string='';

  constructor(
    private _listaCompraService:ListaCompraService,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(): void {
      this.cargarDatos();
  }

  cargarDatos():void{
    this._listaCompraService.getListaCompra().subscribe({
      next:(response) =>{
        this.listaProductos=response;
        this.listaFiltrada=[...this.listaProductos];
        this.cdr.detectChanges();
      },
      error:(error) =>{
        console.error('Error al cargar la lista de productos', error);
      }
    });
  }

  aplicarFiltros():void{
    const nombreProducto=this.filtroProducto.trim().toLowerCase();
    const marca=this.filtroMarca.trim().toLowerCase();

    this.listaFiltrada=this.listaProductos.filter(producto=>{
      const cumpleProducto= !nombreProducto || producto.producto.toLowerCase().includes(nombreProducto);
      const cumpleMarca= !marca || producto.marca.toLowerCase().includes(marca);
      return cumpleProducto && cumpleMarca;
    });
    this.cdr.detectChanges();
  }

  limpiarFiltros():void{
    this.filtroProducto='';
    this.filtroMarca='';
    this.listaFiltrada=[...this.listaProductos];
    this.cdr.detectChanges();
  }

  borrarProducto(id:number):void{
    const ok = confirm('¿Seguro que quieres borrar este producto?');

    if(!ok) return;

        this._listaCompraService.deleteProducto(id).subscribe({
          next:() => {
            this.listaProductos=this.listaProductos.filter( prod => prod.id !== id);
            this.aplicarFiltros();
            this.cdr.detectChanges();
          },
          error:(error)=>{
            console.error('Error al borrar el producto', error);
          }
        });
  }
}
