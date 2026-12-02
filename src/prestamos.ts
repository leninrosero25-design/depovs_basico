import type { Libro } from "./libros.js";
import type { Usuario } from "./usuarios.js";

export interface Prestamo {
  libro: Libro;
  usuario: Usuario;
  fecha: Date;
}

export class PrestamoManager {
  private prestamos: Prestamo[] = [];

  prestar(libro: Libro, usuario: Usuario): boolean {
    if (!libro.disponible) return false;
    libro.disponible = false;
    this.prestamos.push({ libro, usuario, fecha: new Date() });
    return true;
  }

  devolver(libro: Libro): void {
    libro.disponible = true;
    this.prestamos = this.prestamos.filter((p) => p.libro.id !== libro.id);
  }
}