export interface Cancha {
  id: number;
  nombre: string;
  ubicacion: string;
  deporteId: number; 
  deporte?: {id:number , nombre: string }; 
}
