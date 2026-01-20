import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { routing, appRoutingProviders } from './app-routing';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ListaCompra } from './components/lista-compra/lista-compra';
import { DetalleProducto } from './components/detalle-producto/detalle-producto';
import { FormularioProducto } from './components/formulario-producto/formulario-producto';

@NgModule({
  declarations: [
    App,
    ListaCompra,
    DetalleProducto,
    FormularioProducto
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    routing,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    appRoutingProviders
  ],
  bootstrap: [App]
})
export class AppModule { }
