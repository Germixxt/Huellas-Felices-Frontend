package cl.petshop.productos.service;

import cl.petshop.productos.dto.CategoriaRequest;
import cl.petshop.productos.dto.CategoriaResponse;
import cl.petshop.productos.exception.ConflictException;
import cl.petshop.productos.exception.ResourceNotFoundException;
import cl.petshop.productos.model.Categoria;
import cl.petshop.productos.model.Producto;
import cl.petshop.productos.repository.CategoriaRepository;
import cl.petshop.productos.repository.ProductoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoriaServiceTest {

    @Mock
    private CategoriaRepository categoriaRepository;

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private CategoriaService categoriaService;

    @Test
    void listarTodas_retornaListaDeCategorias() {
        Categoria c = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        c.setId(1L);
        when(categoriaRepository.findAllByOrderByIdAsc()).thenReturn(List.of(c));

        List<CategoriaResponse> lista = categoriaService.listarTodas();
        assertEquals(1, lista.size());
        assertEquals("Collares", lista.get(0).nombre());
    }

    @Test
    void crear_conNombreUnico_guardaCategoria() {
        when(categoriaRepository.existsByNombreIgnoreCase("Juguetes")).thenReturn(false);
        when(categoriaRepository.save(any(Categoria.class))).thenAnswer(inv -> {
            Categoria c = inv.getArgument(0);
            c.setId(2L);
            return c;
        });

        CategoriaResponse res = categoriaService.crear(new CategoriaRequest("Juguetes", "Pelotas", "#f77f00", "🎾"));
        assertNotNull(res);
        assertEquals(2L, res.id());
        assertEquals("Juguetes", res.nombre());
    }

    @Test
    void crear_conNombreDuplicado_lanzaConflictException() {
        when(categoriaRepository.existsByNombreIgnoreCase("Collares")).thenReturn(true);

        assertThrows(ConflictException.class, () ->
                categoriaService.crear(new CategoriaRequest("Collares", "Desc", "#ff6b9d", "🦮")));
    }

    @Test
    void eliminar_conProductosAsociados_lanzaConflictException409() {
        Categoria c = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        c.setId(1L);
        when(categoriaRepository.findById(1L)).thenReturn(Optional.of(c));
        when(productoRepository.findByCategoriaIdOrderByIdAsc(1L)).thenReturn(List.of(new Producto()));

        assertThrows(ConflictException.class, () -> categoriaService.eliminar(1L));
    }

    @Test
    void eliminar_sinProductosAsociados_eliminaCorrectamente() {
        Categoria c = new Categoria("Collares", "Desc", "#ff6b9d", "🦮");
        c.setId(1L);
        when(categoriaRepository.findById(1L)).thenReturn(Optional.of(c));
        when(productoRepository.findByCategoriaIdOrderByIdAsc(1L)).thenReturn(Collections.emptyList());

        assertDoesNotThrow(() -> categoriaService.eliminar(1L));
        verify(categoriaRepository).delete(c);
    }

    @Test
    void obtenerPorId_inexistente_lanzaResourceNotFound() {
        when(categoriaRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> categoriaService.obtenerPorId(99L));
    }
}
