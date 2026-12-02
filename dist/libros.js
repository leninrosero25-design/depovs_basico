export class LibroManager {
    libros = [];
    agregarLibro(libro) {
        this.libros.push(libro);
    }
    buscarPorTitulo(titulo) {
        return this.libros.filter((l) => l.titulo.toLowerCase().includes(titulo.toLowerCase()));
    }
    listarDisponibles() {
        return this.libros.filter((l) => l.disponible);
    }
}
