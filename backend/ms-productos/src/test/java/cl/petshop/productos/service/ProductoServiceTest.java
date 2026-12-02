package cl.petshop.productos.service;

import cl.petshop.productos.dto.ItemStockRequest;
import cl.petshop.productos.dto.OperacionStockRequest;
import cl.petshop.productos.dto.ProductoRequest;
import cl.petshop.productos.dto.ProductoResponse;
import cl.petshop.productos.exception.BadRequestException;
import cl.petshop.productos.exception.ConflictException;
import cl.petshop.productos.model.Categoria;
import cl.petshop.productos.model.Producto;
import cl.petshop.productos.repository.CategoriaRepository;
import cl.petshop.productos.repository.ProductoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductoServiceTest {

    @Mock
    private ProductoRepository productoRepository;

    @Mock
    private CategoriaRepository categoriaRepository;

    @InjectMocks
    private ProductoService productoService;

    @Test
    void listar_calculaCamposOfertaYStockCriticoCorrectamente() {
        Categoria cat = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        cat.setId(1L);
        Producto p = new Producto("PET001", "Collar Rojo", "Desc", "Perros", 5000, 3990, 3, 5, "url", cat);
        p.setId(1L);

        when(productoRepository.findByActivoTrueOrderByIdAsc()).thenReturn(List.of(p));

        List<ProductoResponse> res = productoService.listar(null);
        assertEquals(1, res.size());
        ProductoResponse prod = res.get(0);
        assertTrue(prod.enOferta());
        assertEquals(3990, prod.precioFinal());
        assertTrue(prod.critico());
    }

    @Test
    void crear_conDatosValidos_guardaProducto() {
        Categoria cat = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        cat.setId(1L);

        when(productoRepository.existsByCodigoIgnoreCase("PET099")).thenReturn(false);
        when(categoriaRepository.findById(1L)).thenReturn(Optional.of(cat));
        when(productoRepository.save(any(Producto.class))).thenAnswer(inv -> {
            Producto saved = inv.getArgument(0);
            saved.setId(99L);
            return saved;
        });

        ProductoRequest req = new ProductoRequest("pet099", "Arnés", "Desc", "Perros", 10000, 8500, 10, 4, "img.png", 1L);
        ProductoResponse res = productoService.crear(req);

        assertEquals("PET099", res.codigo());
        assertEquals(8500, res.precioFinal());
        assertTrue(res.enOferta());
        assertFalse(res.critico());
    }

    @Test
    void crear_conPrecioOfertaMayorOIgualAPrecioNormal_lanzaBadRequest400() {
        ProductoRequest req = new ProductoRequest("PET099", "Arnés", "Desc", "Perros", 10000, 12000, 10, 4, "img.png", 1L);
        assertThrows(BadRequestException.class, () -> productoService.crear(req));
    }

    @Test
    void crear_conCodigoDuplicado_lanzaConflictException409() {
        when(productoRepository.existsByCodigoIgnoreCase("PET001")).thenReturn(true);
        ProductoRequest req = new ProductoRequest("PET001", "Collar", "Desc", "Perros", 5000, null, 10, 4, "img.png", 1L);
        assertThrows(ConflictException.class, () -> productoService.crear(req));
    }

    @Test
    void descontarStockAtomico_conStockInsuficiente_lanzaConflictException409() {
        Categoria cat = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        Producto p = new Producto("PET001", "Collar Rojo", "Desc", "Perros", 5000, null, 2, 5, "url", cat);
        p.setId(1L);

        when(productoRepository.findById(1L)).thenReturn(Optional.of(p));

        OperacionStockRequest op = new OperacionStockRequest(List.of(new ItemStockRequest(1L, 5)));
        assertThrows(ConflictException.class, () -> productoService.descontarStockAtomico(op));
    }

    @Test
    void eliminar_desactivaProductoLogicamente() {
        Categoria cat = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        Producto p = new Producto("PET001", "Collar Rojo", "Desc", "Perros", 5000, null, 10, 5, "url", cat);
        p.setId(1L);

        when(productoRepository.findById(1L)).thenReturn(Optional.of(p));

        productoService.eliminar(1L);

        assertFalse(p.isActivo());
        verify(productoRepository).save(p);
    }
}
