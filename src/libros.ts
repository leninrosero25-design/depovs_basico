export interface Libro {
  id: string;
  titulo: string;
  autor: string;
  disponible: boolean;
}

export class LibroManager {
  private libros: Libro[] = [];

  agregarLibro(libro: Libro): void {
    this.libros.push(libro);
  }

  buscarPorTitulo(titulo: string): Libro[] {
    return this.libros.filter((l) =>
      l.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
  }

  listarDisponibles(): Libro[] {
    return this.libros.filter((l) => l.disponible);
  }
}