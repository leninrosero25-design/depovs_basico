export class UsuarioManager {
    usuarios = [];
    registrar(usuario) {
        this.usuarios.push(usuario);
    }
    buscarPorId(id) {
        return this.usuarios.find((u) => u.id === id);
    }
}
