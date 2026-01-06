const UsuariosData = require('../../models/Usuarios/UsauriosData');
const UsuariosDataArray = require('../../Data/Usuarios/DataUsuarios');

class ServicesUsuarios {
    constructor() {
        this.Usuarios = UsuariosDataArray;
    }


    async GetAllUsuarios() {
        return new Promise((resolve) => {
            resolve(this.Usuarios);
        })
    }


    async GetUsuriosByRol(rol){
        return new Promise((resolve) => {
            const UsuarioRolAdmin = this.Usuarios.filter(usuario => usuario.rol === "admin");
            resolve(UsuarioRolAdmin);
        })
    }


    async GetUsuariosID(id) {
        return new Promise((resolve, reject) => {
            const usuario = this.Usuarios.find(usuario => usuario.id === id);
            if (!usuario) {
                reject(new Error("Usuario no encontrado"));
                return;
            }
            resolve(usuario);
        })
    }

    /**
     * Busca un usuario por su email
     * Útil para autenticación (login)
     * 
     * @param {string} email - Email del usuario a buscar
     * @returns {Promise<Object>} Usuario encontrado
     * @throws {Error} Si el usuario no existe
     */
    async GetUsuarioByEmail(email) {
        return new Promise((resolve, reject) => {
            if (!email || typeof email !== 'string') {
                reject(new Error("Email no proporcionado o inválido"));
                return;
            }
            
            const usuario = this.Usuarios.find(usuario => 
                usuario.email.toLowerCase() === email.toLowerCase()
            );
            
            if (!usuario) {
                reject(new Error("Usuario no encontrado"));
                return;
            }
            
            resolve(usuario);
        });
    }

    async CreateUsuario(usuario) {
        return new Promise((resolve, reject) => {
            try {
                const nuevoID = usuario.id || (this.Usuarios.length > 0
                    ? Math.max(...this.Usuarios.map(u => u.id)) + 1
                    : 1);
                
                const NuevoUsuario = new UsuariosData(
                    nuevoID,
                    usuario.nombre,
                    usuario.email,
                    usuario.password
                );

                this.Usuarios.push(NuevoUsuario);
                resolve(NuevoUsuario);
            } catch (error) {
                reject(error);
            }
        });
    }

    async UpdateUsuario(id , actualizaciones) {
        return new Promise((resolve, reject)=>{
            try {
                const UsuarioEncontrado = this.Usuarios.find(usuario => usuario.id === id);
                if(!UsuarioEncontrado) {
                    reject(new Error("Usuario no encontrado"));
                    return;
                }
                if(actualizaciones.nombre !== undefined) {
                    UsuarioEncontrado.nombre = actualizaciones.nombre;
                }
                if(actualizaciones.email !== undefined) {
                    UsuarioEncontrado.email = actualizaciones.email;
                }
                if(actualizaciones.password !== undefined) {
                    UsuarioEncontrado.password = actualizaciones.password;
                }
                resolve(UsuarioEncontrado);
            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = ServicesUsuarios;
