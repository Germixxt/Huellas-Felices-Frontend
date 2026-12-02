package cl.petshop.ventas.service;

import cl.petshop.ventas.dto.InventarioCategoriaResponse;
import cl.petshop.ventas.dto.ProductoRemotoDto;
import cl.petshop.ventas.dto.ResumenVentasResponse;
import cl.petshop.ventas.model.Boleta;
import cl.petshop.ventas.model.EstadoBoleta;
import cl.petshop.ventas.repository.BoletaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReporteService {

    private final BoletaRepository boletaRepository;
    private final ProductoRestClient productoRestClient;

    public ReporteService(BoletaRepository boletaRepository, ProductoRestClient productoRestClient) {
        this.boletaRepository = boletaRepository;
        this.productoRestClient = productoRestClient;
    }

    @Transactional(readOnly = true)
    public ResumenVentasResponse obtenerResumen() {
        List<Boleta> boletas = boletaRepository.findAll();
        // Excluir estrictamente las boletas con estado ANULADA
        List<Boleta> boletasValidas = boletas.stream()
                .filter(b -> b.getEstado() != EstadoBoleta.ANULADA)
                .toList();

        long totalBoletas = boletasValidas.size();
        long montoTotalVentas = boletasValidas.stream()
                .mapToLong(b -> b.getTotal() != null ? b.getTotal() : 0L)
                .sum();

        List<ProductoRemotoDto> productosActivos;
        try {
            productosActivos = productoRestClient.listarProductos();
        } catch (Exception e) {
            productosActivos = List.of();
        }

        long totalProductos = productosActivos.size();
        long productosCriticos = productosActivos.stream().filter(ProductoRemotoDto::critico).count();
        long productosEnOferta = productosActivos.stream().filter(ProductoRemotoDto::enOferta).count();

        List<InventarioCategoriaResponse> inventarioPorCategoria = calcularInventarioPorCategoria(productosActivos);

        return new ResumenVentasResponse(
                totalBoletas,
                montoTotalVentas,
                totalProductos,
                productosCriticos,
                productosEnOferta,
                3L,
                inventarioPorCategoria
        );
    }

    @Transactional(readOnly = true)
    public List<InventarioCategoriaResponse> obtenerInventarioPorCategoria() {
        List<ProductoRemotoDto> productosActivos;
        try {
            productosActivos = productoRestClient.listarProductos();
        } catch (Exception e) {
            productosActivos = List.of();
        }
        return calcularInventarioPorCategoria(productosActivos);
    }

    private List<InventarioCategoriaResponse> calcularInventarioPorCategoria(List<ProductoRemotoDto> productos) {
        Map<Long, List<ProductoRemotoDto>> agrupados = new LinkedHashMap<>();
        for (ProductoRemotoDto p : productos) {
            Long catId = p.categoriaId() != null ? p.categoriaId() : 0L;
            agrupados.computeIfAbsent(catId, k -> new ArrayList<>()).add(p);
        }

        List<InventarioCategoriaResponse> resultado = new ArrayList<>();
        for (Map.Entry<Long, List<ProductoRemotoDto>> entry : agrupados.entrySet()) {
            List<ProductoRemotoDto> prods = entry.getValue();
            ProductoRemotoDto primero = prods.get(0);
            long cantidadProductos = prods.size();
            long stockTotal = prods.stream().mapToLong(p -> p.stock() != null ? p.stock() : 0L).sum();
            long valorInventario = prods.stream()
                    .mapToLong(p -> (long) (p.precioFinal() != null ? p.precioFinal() : p.precio())
                            * (p.stock() != null ? p.stock() : 0))
                    .sum();

            resultado.add(new InventarioCategoriaResponse(
                    entry.getKey(),
                    primero.categoriaNombre() != null ? primero.categoriaNombre() : "General",
                    primero.categoriaColor() != null ? primero.categoriaColor() : "#ff6b9d",
                    cantidadProductos,
                    stockTotal,
                    valorInventario
            ));
        }
        return resultado;
    }
}
