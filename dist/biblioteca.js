import { LibroManager } from "./libros.js";
import { UsuarioManager } from "./usuarios.js";
import { PrestamoManager } from "./prestamos.js";
export class Biblioteca {
    libros = new LibroManager();
    usuarios = new UsuarioManager();
    prestamos = new PrestamoManager();
}
