import { Component, OnInit } from '@angular/core';
import Empleado from '../../models/Empleado';
import EmpeadoService from '../../services/EmpleadosService';

@Component({
  selector: 'app-subordinados-component',
  standalone: false,
  templateUrl: './subordinados-component.html',
  styleUrl: './subordinados-component.css',
})
export class SubordinadosComponent implements OnInit {

  public subordinados! : Array<Empleado>;
  public mvp!: Empleado;

  constructor(private _empleadoService: EmpeadoService) { }


  loadSubordinados(): void {
    this._empleadoService.loadSubordinados().then((response) => {
      this.subordinados = response;
    });
  }

  ngOnInit(): void {
    this.loadSubordinados();
  }

  cambiarMvp(empleado: Empleado): void {
    this.mvp = empleado;
  }

}