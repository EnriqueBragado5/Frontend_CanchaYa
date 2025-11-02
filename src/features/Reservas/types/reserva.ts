import { Usuario } from "../../Usuarios/types/usuario";
import { Cancha } from "../../Canchas/types/cancha";

export interface Reserva {
  id: number;
  fecha: string; 
  hora: string;  
  usuario: Usuario;
  cancha: Cancha;
}
