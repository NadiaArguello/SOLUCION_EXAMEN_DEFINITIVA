import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule, Router } from "@angular/router";
import { Route } from "@angular/router";

import { ListaCompra } from "./components/lista-compra/lista-compra";
import { DetalleProducto } from "./components/detalle-producto/detalle-producto";
import { FormularioProducto } from "./components/formulario-producto/formulario-producto";

const misRutas : Routes = [
    {path:'',component:ListaCompra},
    {path:'listaCompra/nuevo',component:FormularioProducto},
    {path:'listaCompra/:id',component:DetalleProducto},
    {path:'**',component:ListaCompra}
];

export const appRoutingProviders: any[]=[];
export const routing: ModuleWithProviders<Route>=RouterModule.forRoot(misRutas);