package cl.petshop.ventas.dto;

import cl.petshop.ventas.model.Boleta;
import cl.petshop.ventas.model.EstadoBoleta;
import java.time.LocalDateTime;
import java.util.List;

public record BoletaResponse(
        Long id,
        String numeroBoleta,
        LocalDateTime fecha,
        Long usuarioId,
        String usuarioNombre,
        String usuarioCorreo,
        String direccionEnvio,
        String metodoPago,
        Integer subtotal,
        Integer total,
        EstadoBoleta estado,
        List<DetalleBoletaResponse> detalles
) {
    public static BoletaResponse fromEntity(Boleta b) {
        return new BoletaResponse(
                b.getId(),
                b.getNumeroBoleta(),
                b.getFecha(),
                b.getUsuarioId(),
                b.getClienteNombre(),
                b.getClienteCorreo(),
                b.getDireccionEnvio(),
                b.getMetodoPago(),
                b.getSubtotal(),
                b.getTotal(),
                b.getEstado(),
                b.getDetalles().stream().map(DetalleBoletaResponse::fromEntity).toList()
        );
    }
}
