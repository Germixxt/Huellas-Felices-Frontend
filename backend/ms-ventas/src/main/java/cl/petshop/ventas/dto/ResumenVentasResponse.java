package cl.petshop.ventas.dto;

import java.util.List;

public record ResumenVentasResponse(
        long totalBoletas,
        long montoTotalVentas,
        long totalProductos,
        long productosCriticos,
        long productosEnOferta,
        long totalUsuarios,
        List<InventarioCategoriaResponse> inventarioPorCategoria
) {
}
