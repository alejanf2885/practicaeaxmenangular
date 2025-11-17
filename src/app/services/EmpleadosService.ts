import axios from 'axios';
import { environment } from '../../environments/environment.development';
import Empleado from '../models/Empleado';

export default class EmpeadoService {
  async loadPerfil(): Promise<Empleado> {
    const request = 'api/Empleados/PerfilEmpleado';
    let token = localStorage.getItem('token');
    let url = environment.url + request;
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  }


   async loadSubordinados(): Promise<Array<Empleado>> {
    const request = 'api/Empleados/Subordinados';
    let token = localStorage.getItem('token');
    let url = environment.url + request;
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  }
}
