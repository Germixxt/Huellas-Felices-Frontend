package cl.petshop.ventas.dto;

import cl.petshop.ventas.model.DetalleBoleta;

public record DetalleBoletaResponse(
        Long id,
        Long productoId,
        String productoCodigo,
        String productoNombre,
        String productoImagenUrl,
        Integer cantidad,
        Integer precioUnitario,
        Integer subtotal
) {
    public static DetalleBoletaResponse fromEntity(DetalleBoleta d) {
        return new DetalleBoletaResponse(
                d.getId(),
                d.getProductoId(),
                d.getProductoCodigo(),
                d.getProductoNombre(),
                d.getProductoImagenUrl(),
                d.getCantidad(),
                d.getPrecioUnitario(),
                d.getSubtotal()
        );
    }
}
