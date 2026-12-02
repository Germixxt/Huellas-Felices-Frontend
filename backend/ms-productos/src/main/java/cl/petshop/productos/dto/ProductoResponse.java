package cl.petshop.productos.dto;

import cl.petshop.productos.model.Producto;

public record ProductoResponse(
        Long id,
        String codigo,
        String nombre,
        String descripcion,
        String especie,
        Integer precio,
        Integer precioOferta,
        Integer precioFinal,
        boolean enOferta,
        Integer stock,
        Integer stockCritico,
        boolean critico,
        String imagenUrl,
        Long categoriaId,
        String categoriaNombre,
        String categoriaColor
) {
    public static ProductoResponse fromEntity(Producto p) {
        return new ProductoResponse(
                p.getId(),
                p.getCodigo(),
                p.getNombre(),
                p.getDescripcion(),
                p.getEspecie(),
                p.getPrecio(),
                p.getPrecioOferta(),
                p.getPrecioFinal(),
                p.enOferta(),
                p.getStock(),
                p.getStockCritico(),
                p.isCritico(),
                p.getImagenUrl(),
                p.getCategoria() != null ? p.getCategoria().getId() : null,
                p.getCategoria() != null ? p.getCategoria().getNombre() : "General",
                p.getCategoria() != null ? p.getCategoria().getColor() : "#ff6b9d"
        );
    }
}
