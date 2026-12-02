package cl.petshop.ventas.dto;

import cl.petshop.ventas.model.EstadoBoleta;
import jakarta.validation.constraints.NotNull;

public record EstadoRequest(
        @NotNull(message = "El estado es obligatorio")
        EstadoBoleta estado
) {
}
