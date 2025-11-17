import { Component, OnInit } from '@angular/core';
import Empleado from '../../models/Empleado';
import EmpeadoService from '../../services/EmpleadosService';

@Component({
  selector: 'app-perfil',
  standalone: false,
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.css',
})
export class PerfilComponent implements OnInit {
  public empleado!: Empleado;

  constructor(private _empleadoService: EmpeadoService) {}

  ngOnInit(): void {
    this.loadPerfil();
  }

  loadPerfil(): void {
    this._empleadoService.loadPerfil().then((response) => {
      this.empleado = response;
    });
  }
}