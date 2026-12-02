package cl.petshop.productos.controller;

import cl.petshop.productos.dto.OperacionStockRequest;
import cl.petshop.productos.dto.ProductoRequest;
import cl.petshop.productos.dto.ProductoResponse;
import cl.petshop.productos.service.ProductoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/productos")
@Tag(name = "1. Productos", description = "Gestión del catálogo de productos, ofertas, críticos y operaciones internas de stock")
public class ProductoController {

    private final ProductoService productoService;
    private final String internalApiKey;

    public ProductoController(
            ProductoService productoService,
            @Value("${app.internal.key:PetShopInternalKey2026}") String internalApiKey
    ) {
        this.productoService = productoService;
        this.internalApiKey = internalApiKey;
    }

    @GetMapping
    @Operation(summary = "Listar productos activos (con filtro opcional por categoría)")
    public ResponseEntity<List<ProductoResponse>> listar(@RequestParam(required = false) Long categoriaId) {
        return ResponseEntity.ok(productoService.listar(categoriaId));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de un producto por ID")
    public ResponseEntity<ProductoResponse> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(productoService.obtenerPorId(id));
    }

    @GetMapping("/ofertas")
    @Operation(summary = "Listar productos actualmente en oferta")
    public ResponseEntity<List<ProductoResponse>> listarOfertas() {
        return ResponseEntity.ok(productoService.listarOfertas());
    }

    @GetMapping("/criticos")
    @Operation(summary = "Listar productos con stock crítico (Exclusivo ADMIN)")
    public ResponseEntity<List<ProductoResponse>> listarCriticos() {
        return ResponseEntity.ok(productoService.listarCriticos());
    }

    @PostMapping
    @Operation(summary = "Crear nuevo producto (Exclusivo ADMIN)")
    public ResponseEntity<ProductoResponse> crear(@Valid @RequestBody ProductoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productoService.crear(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un producto existente (Exclusivo ADMIN)")
    public ResponseEntity<ProductoResponse> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody ProductoRequest request
    ) {
        return ResponseEntity.ok(productoService.actualizar(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar (desactivar) un producto por ID (Exclusivo ADMIN)")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/stock/descontar")
    @Operation(summary = "Endpoint interno (ms-ventas -> ms-productos): descontar stock de forma atómica")
    public ResponseEntity<List<ProductoResponse>> descontarStock(
            @RequestHeader(value = "X-Internal-Key", required = false) String key,
            @Valid @RequestBody OperacionStockRequest request
    ) {
        validarClaveInterna(key);
        return ResponseEntity.ok(productoService.descontarStockAtomico(request));
    }

    @PostMapping("/stock/reponer")
    @Operation(summary = "Endpoint interno (ms-ventas -> ms-productos): reponer stock en compensación o anulación")
    public ResponseEntity<List<ProductoResponse>> reponerStock(
            @RequestHeader(value = "X-Internal-Key", required = false) String key,
            @Valid @RequestBody OperacionStockRequest request
    ) {
        validarClaveInterna(key);
        return ResponseEntity.ok(productoService.reponerStockAtomico(request));
    }

    private void validarClaveInterna(String key) {
        if (key == null || !key.equals(internalApiKey)) {
            throw new AccessDeniedException("Acceso denegado: este endpoint es de uso interno exclusivo entre microservicios");
        }
    }
}
