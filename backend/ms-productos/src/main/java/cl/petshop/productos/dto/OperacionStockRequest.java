package cl.petshop.productos.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record OperacionStockRequest(
        @NotEmpty(message = "La lista de items no puede estar vacía")
        @Valid
        List<ItemStockRequest> items
) {
}
