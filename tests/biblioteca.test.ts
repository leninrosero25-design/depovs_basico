import { describe, it, expect } from "vitest";
import { Biblioteca } from "../src/biblioteca.js";

describe("Biblioteca", () => {
  it("presta y devuelve un libro", () => {
    const b = new Biblioteca();
    const libro = { id: "1", titulo: "Dune", autor: "Herbert", disponible: true };
    const user = { id: "u1", nombre: "Mateo", email: "m@test.com" };
    b.libros.agregarLibro(libro);
    expect(b.prestamos.prestar(libro, user)).toBe(true);
    expect(libro.disponible).toBe(false);
    b.prestamos.devolver(libro);
    expect(libro.disponible).toBe(true);
  });
});