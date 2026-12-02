package cl.petshop.productos.dto;

import cl.petshop.productos.model.Categoria;

public record CategoriaResponse(
        Long id,
        String nombre,
        String descripcion,
        String color,
        String icono
) {
    public static CategoriaResponse fromEntity(Categoria c) {
        return new CategoriaResponse(
                c.getId(),
                c.getNombre(),
                c.getDescripcion(),
                c.getColor(),
                c.getIcono()
        );
    }
}
