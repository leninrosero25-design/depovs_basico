export interface Usuario {
  id: string;
  nombre: string;
  email: string;
}

export class UsuarioManager {
  private usuarios: Usuario[] = [];

  registrar(usuario: Usuario): void {
    this.usuarios.push(usuario);
  }

  buscarPorId(id: string): Usuario | undefined {
    return this.usuarios.find((u) => u.id === id);
  }
}