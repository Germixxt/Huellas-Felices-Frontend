package cl.petshop.productos.dto;

import jakarta.validation.constraints.NotBlank;

public record CategoriaRequest(
        @NotBlank(message = "El nombre de la categoría es obligatorio")
        String nombre,
        String descripcion,
        String color,
        String icono
) {
}
