package cl.petshop.ventas.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record CompraRequest(
        @NotBlank(message = "La dirección de envío es obligatoria")
        String direccionEnvio,

        @NotBlank(message = "El método de pago es obligatorio")
        String metodoPago,

        @NotEmpty(message = "La compra debe contener al menos un producto")
        @Valid
        List<ItemCompraRequest> items,

        String clienteNombre,
        String clienteCorreo
) {
    public CompraRequest(String direccionEnvio, String metodoPago, List<ItemCompraRequest> items) {
        this(direccionEnvio, metodoPago, items, null, null);
    }
}
