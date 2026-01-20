import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable ()

export class ListaCompraService {
    public productosURL: string;

    constructor(private _http:HttpClient){
        this.productosURL='https://694ad9fb26e870772066bff3.mockapi.io/api/lista-compra';
    }

    getListaCompra():Observable<any>{
        return this._http.get(this.productosURL);
        
    }

    getProducto(id:string):Observable<any>{
        return this._http.get(`${this.productosURL}/${id}`);        
    }

    postProducto(datosProducto: any):Observable<any>{
        return this._http.post(this.productosURL, datosProducto);        
    }

    putProducto(id:string, datosProducto: any):Observable<any>{
        return this._http.put(`${this.productosURL}/${id}`, datosProducto);        
    }

    deleteProducto(id:string):Observable<any>{
        return this._http.delete(`${this.productosURL}/${id}`);        
    }
}