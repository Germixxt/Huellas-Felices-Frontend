package cl.petshop.usuarios.dto;

import cl.petshop.usuarios.model.Rol;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UsuarioRequest(
        @NotBlank(message = "El nombre es obligatorio")
        String nombre,
        String apellido,

        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "Correo inválido")
        String correo,

        String password,

        @NotBlank(message = "El RUN chileno es obligatorio")
        String rut,

        String telefono,
        String direccion,

        @NotNull(message = "El rol es obligatorio")
        Rol rol,

        Boolean activo
) {
}
