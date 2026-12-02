import { Biblioteca } from "./biblioteca.js";

const b = new Biblioteca();
b.libros.agregarLibro({ id: "1", titulo: "Cien años de soledad", autor: "García Márquez", disponible: true });
b.usuarios.registrar({ id: "u1", nombre: "Mateo", email: "mateo@test.com" });

console.log("Disponibles:", b.libros.listarDisponibles());