package cl.petshop.ventas.controller;

import cl.petshop.ventas.dto.InventarioCategoriaResponse;
import cl.petshop.ventas.dto.ResumenVentasResponse;
import cl.petshop.ventas.service.ReporteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reportes")
@Tag(name = "2. Reportes", description = "KPIs de ventas excluyendo boletas anuladas e inventario por categoría")
public class ReporteController {

    private final ReporteService reporteService;

    public ReporteController(ReporteService reporteService) {
        this.reporteService = reporteService;
    }

    @GetMapping
    @Operation(summary = "Obtener resumen general de KPIs de ventas e inventario")
    public ResponseEntity<ResumenVentasResponse> obtenerResumen() {
        return ResponseEntity.ok(reporteService.obtenerResumen());
    }

    @GetMapping("/resumen")
    @Operation(summary = "Obtener resumen general de KPIs excluyendo boletas anuladas")
    public ResponseEntity<ResumenVentasResponse> obtenerResumenAlias() {
        return ResponseEntity.ok(reporteService.obtenerResumen());
    }

    @GetMapping("/inventario-categorias")
    @Operation(summary = "Obtener métricas de inventario agrupadas por categoría")
    public ResponseEntity<List<InventarioCategoriaResponse>> obtenerInventarioCategorias() {
        return ResponseEntity.ok(reporteService.obtenerInventarioPorCategoria());
    }
}
