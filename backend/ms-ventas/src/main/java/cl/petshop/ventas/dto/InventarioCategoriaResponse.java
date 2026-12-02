package cl.petshop.ventas.dto;

public record InventarioCategoriaResponse(
        Long categoriaId,
        String categoriaNombre,
        String categoriaColor,
        long cantidadProductos,
        long stockTotal,
        long valorInventario
) {
}
