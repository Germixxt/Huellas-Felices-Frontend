package cl.petshop.ventas.dto;

public record ProductoRemotoDto(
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
}
