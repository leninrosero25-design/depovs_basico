export class PrestamoManager {
    prestamos = [];
    prestar(libro, usuario) {
        if (!libro.disponible)
            return false;
        libro.disponible = false;
        this.prestamos.push({ libro, usuario, fecha: new Date() });
        return true;
    }
    devolver(libro) {
        libro.disponible = true;
        this.prestamos = this.prestamos.filter((p) => p.libro.id !== libro.id);
    }
}
