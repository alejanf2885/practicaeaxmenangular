import { Component, EventEmitter, Input, Output } from '@angular/core';
import Empleado from '../../models/Empleado';

@Component({
  selector: 'app-empleado-component',
  standalone: false,
  templateUrl: './empleado-component.html',
  styleUrl: './empleado-component.css',
})
export class EmpleadoComponent {


  @Input() empleado!: Empleado;
  @Output() setMVP = new EventEmitter<Empleado>();


  cambiarMvp(): void {
    this.setMVP.emit(this.empleado);
  }

}
