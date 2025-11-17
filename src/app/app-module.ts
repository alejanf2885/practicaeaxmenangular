import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LoginComponent } from './components/login-component/login-component';
import { FormsModule } from '@angular/forms';
import LoginService from './services/LoginSerivce';
import { PerfilComponent } from './components/perfil-component/perfil-component';
import EmpeadoService from './services/EmpleadosService';
import { SubordinadosComponent } from './components/subordinados-component/subordinados-component';
import { EmpleadoComponent } from './components/empleado-component/empleado-component';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    PerfilComponent,
    SubordinadosComponent,
    EmpleadoComponent
  ],
  imports: [
    
    FormsModule,
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    LoginService,
    EmpeadoService,
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
