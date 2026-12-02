package cl.petshop.usuarios.dto;

import jakarta.validation.constraints.NotBlank;

public record PerfilRequest(
        @NotBlank(message = "El nombre es obligatorio")
        String nombre,
        String apellido,
        String rut,
        String telefono,
        String direccion,
        String password
) {
}
