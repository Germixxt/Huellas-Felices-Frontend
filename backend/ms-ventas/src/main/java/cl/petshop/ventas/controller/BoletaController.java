package cl.petshop.ventas.controller;

import cl.petshop.ventas.dto.BoletaResponse;
import cl.petshop.ventas.dto.CompraRequest;
import cl.petshop.ventas.dto.EstadoRequest;
import cl.petshop.ventas.service.BoletaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/boletas")
@Tag(name = "1. Boletas y Órdenes", description = "Procesamiento de compras vía RestClient (con descuento/reposición de stock en ms-productos)")
public class BoletaController {

    private final BoletaService boletaService;

    public BoletaController(BoletaService boletaService) {
        this.boletaService = boletaService;
    }

    @PostMapping
    @Operation(summary = "Crear compra / boleta (soporta cliente autenticado o invitado sin cuenta)")
    public ResponseEntity<BoletaResponse> crearCompra(
            Authentication authentication,
            @Valid @RequestBody CompraRequest request
    ) {
        Long usuarioId = null;
        String nombre = null;
        String correo = null;

        if (authentication != null && authentication.isAuthenticated()) {
            correo = authentication.getName();
            if (authentication.getDetails() instanceof Map<?, ?> details) {
                Object idObj = details.get("id");
                if (idObj instanceof Number n && n.longValue() > 0) {
                    usuarioId = n.longValue();
                }
                Object nomObj = details.get("nombre");
                if (nomObj != null) {
                    nombre = nomObj.toString();
                }
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(boletaService.crearCompra(usuarioId, nombre, correo, request));
    }

    @GetMapping("/mias")
    @Operation(summary = "Obtener el historial de compras del usuario autenticado")
    public ResponseEntity<List<BoletaResponse>> listarMisBoletas(Authentication authentication) {
        String correo = authentication.getName();
        return ResponseEntity.ok(boletaService.listarMisBoletas(correo));
    }

    @GetMapping
    @Operation(summary = "Listar todas las boletas del sistema (ADMIN / VENDEDOR)")
    public ResponseEntity<List<BoletaResponse>> listarTodas() {
        return ResponseEntity.ok(boletaService.listarTodas());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de una boleta por ID (ADMIN / VENDEDOR)")
    public ResponseEntity<BoletaResponse> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(boletaService.obtenerPorId(id));
    }

    @PatchMapping("/{id}/estado")
    @Operation(summary = "Actualizar estado de una boleta (si pasa a ANULADA repone stock en ms-productos)")
    public ResponseEntity<BoletaResponse> cambiarEstado(
            @PathVariable Long id,
            @Valid @RequestBody EstadoRequest request
    ) {
        return ResponseEntity.ok(boletaService.cambiarEstado(id, request.estado()));
    }
}
