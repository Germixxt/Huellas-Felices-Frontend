package cl.petshop.usuarios.dto;

import cl.petshop.usuarios.model.Rol;
import cl.petshop.usuarios.model.Usuario;

public record UsuarioResponse(
        Long id,
        String nombre,
        String apellido,
        String correo,
        String rut,
        String telefono,
        String direccion,
        Rol rol,
        boolean activo
) {
    public static UsuarioResponse fromEntity(Usuario u) {
        return new UsuarioResponse(
                u.getId(),
                u.getNombre(),
                u.getApellido(),
                u.getCorreo(),
                u.getRut(),
                u.getTelefono(),
                u.getDireccion(),
                u.getRol(),
                u.isActivo()
        );
    }
}
