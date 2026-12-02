package cl.petshop.ventas.service;

import cl.petshop.ventas.dto.BoletaResponse;
import cl.petshop.ventas.dto.CompraRequest;
import cl.petshop.ventas.dto.ItemCompraRequest;
import cl.petshop.ventas.dto.ProductoRemotoDto;
import cl.petshop.ventas.exception.ResourceNotFoundException;
import cl.petshop.ventas.model.Boleta;
import cl.petshop.ventas.model.DetalleBoleta;
import cl.petshop.ventas.model.EstadoBoleta;
import cl.petshop.ventas.repository.BoletaRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class BoletaService {

    private static final Logger log = LoggerFactory.getLogger(BoletaService.class);

    private final BoletaRepository boletaRepository;
    private final ProductoRestClient productoRestClient;

    public BoletaService(
            BoletaRepository boletaRepository,
            ProductoRestClient productoRestClient
    ) {
        this.boletaRepository = boletaRepository;
        this.productoRestClient = productoRestClient;
    }

    /**
     * Sobrecarga compatible con tests y llamadas directas con correoUsuario.
     */
    @Transactional
    public BoletaResponse crearCompra(String correoUsuario, CompraRequest request) {
        return crearCompra(null, correoUsuario, correoUsuario, request);
    }

    /**
     * Crea una boleta consultando precios y descontando stock en ms-productos vía RestClient.
     * Soporta usuarioId nullable (compras de invitados sin cuenta) y ejecuta compensación
     * automática llamando a /stock/reponer si falla la persistencia local de la boleta.
     */
    @Transactional
    public BoletaResponse crearCompra(Long usuarioId, String nombreToken, String correoToken, CompraRequest request) {
        // 1. Solicitar a ms-productos el descuento atómico de stock y obtener los snapshots de productos/precios vigentes
        List<ProductoRemotoDto> productosActualizados = productoRestClient.descontarStock(request.items());
        Map<Long, ProductoRemotoDto> mapaProductos = productosActualizados.stream()
                .collect(Collectors.toMap(ProductoRemotoDto::id, Function.identity(), (a, b) -> a));

        try {
            Boleta boleta = new Boleta();
            boleta.setNumeroBoleta(generarNumeroBoleta());
            boleta.setFecha(LocalDateTime.now());
            boleta.setUsuarioId(usuarioId != null && usuarioId > 0 ? usuarioId : null);

            String nombreFinal = (nombreToken != null && !nombreToken.isBlank())
                    ? nombreToken
                    : (request.clienteNombre() != null && !request.clienteNombre().isBlank()
                    ? request.clienteNombre().trim() : "Cliente Invitado");

            String correoFinal = (correoToken != null && !correoToken.isBlank())
                    ? correoToken
                    : (request.clienteCorreo() != null && !request.clienteCorreo().isBlank()
                    ? request.clienteCorreo().trim() : "invitado@huellasfelices.cl");

            boleta.setClienteNombre(nombreFinal);
            boleta.setClienteCorreo(correoFinal);
            boleta.setDireccionEnvio(request.direccionEnvio().trim());
            boleta.setMetodoPago(request.metodoPago().trim());
            boleta.setEstado(EstadoBoleta.PAGADA);

            int subtotalAcumulado = 0;

            for (ItemCompraRequest item : request.items()) {
                ProductoRemotoDto prod = mapaProductos.get(item.productoId());
                if (prod == null) {
                    throw new ResourceNotFoundException("Producto no retornado por ms-productos con ID: " + item.productoId());
                }

                int precioUnitario = prod.precioFinal() != null
                        ? prod.precioFinal()
                        : (prod.precioOferta() != null && prod.precioOferta() > 0 && prod.precioOferta() < prod.precio()
                        ? prod.precioOferta() : prod.precio());

                DetalleBoleta detalle = new DetalleBoleta(
                        prod.id(),
                        prod.codigo(),
                        prod.nombre(),
                        prod.imagenUrl(),
                        item.cantidad(),
                        precioUnitario
                );
                boleta.agregarDetalle(detalle);
                subtotalAcumulado += detalle.getSubtotal();
            }

            boleta.setSubtotal(subtotalAcumulado);
            boleta.setTotal(subtotalAcumulado);

            Boleta guardada = boletaRepository.save(boleta);
            return BoletaResponse.fromEntity(guardada);
        } catch (Exception ex) {
            log.error("⚠️ Error al guardar la boleta en ms-ventas. Ejecutando compensación de stock en ms-productos...", ex);
            try {
                productoRestClient.reponerStock(request.items());
            } catch (Exception compEx) {
                log.error("❌ Falló la compensación de stock en ms-productos: {}", compEx.getMessage());
            }
            throw ex;
        }
    }

    @Transactional(readOnly = true)
    public List<BoletaResponse> listarMisBoletas(String correoUsuario) {
        return boletaRepository.findByClienteCorreoIgnoreCaseOrderByFechaDescIdDesc(correoUsuario)
                .stream()
                .map(BoletaResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<BoletaResponse> listarTodas() {
        return boletaRepository.findAllByOrderByFechaDescIdDesc()
                .stream()
                .map(BoletaResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public BoletaResponse obtenerPorId(Long id) {
        Boleta boleta = boletaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Boleta no encontrada con ID: " + id));
        return BoletaResponse.fromEntity(boleta);
    }

    @Transactional
    public BoletaResponse cambiarEstado(Long id, EstadoBoleta nuevoEstado) {
        Boleta boleta = boletaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Boleta no encontrada con ID: " + id));

        // Si se anula una boleta que no estaba anulada antes, reponemos el stock en ms-productos vía RestClient
        if (nuevoEstado == EstadoBoleta.ANULADA && boleta.getEstado() != EstadoBoleta.ANULADA) {
            List<ItemCompraRequest> itemsAReponer = boleta.getDetalles().stream()
                    .map(d -> new ItemCompraRequest(d.getProductoId(), d.getCantidad()))
                    .toList();
            productoRestClient.reponerStock(itemsAReponer);
        }

        boleta.setEstado(nuevoEstado);
        return BoletaResponse.fromEntity(boletaRepository.save(boleta));
    }

    private String generarNumeroBoleta() {
        long count = boletaRepository.count() + 1;
        String sufijo = UUID.randomUUID().toString().substring(0, 4).toUpperCase();
        return String.format("BOL-%04d-%s", count, sufijo);
    }
}
