package cl.petshop.ventas.service;

import cl.petshop.ventas.dto.BoletaResponse;
import cl.petshop.ventas.dto.CompraRequest;
import cl.petshop.ventas.dto.ItemCompraRequest;
import cl.petshop.ventas.dto.ProductoRemotoDto;
import cl.petshop.ventas.exception.ConflictException;
import cl.petshop.ventas.exception.ServiceUnavailableException;
import cl.petshop.ventas.model.Boleta;
import cl.petshop.ventas.model.DetalleBoleta;
import cl.petshop.ventas.model.EstadoBoleta;
import cl.petshop.ventas.repository.BoletaRepository;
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
class BoletaServiceTest {

    @Mock
    private BoletaRepository boletaRepository;

    @Mock
    private ProductoRestClient productoRestClient;

    @InjectMocks
    private BoletaService boletaService;

    @Test
    void crearCompra_conStockSuficiente_descuentaStockViaRestClientYCalculaTotalConOferta() {
        ProductoRemotoDto prodRemoto = new ProductoRemotoDto(
                1L, "PET001", "Collar Rojo", "Desc", "Perros",
                5000, 3990, 3990, true, 7, 5, false, "url",
                1L, "Collares", "#ff6b9d"
        );

        when(productoRestClient.descontarStock(any())).thenReturn(List.of(prodRemoto));
        when(boletaRepository.count()).thenReturn(2L);
        when(boletaRepository.save(any(Boleta.class))).thenAnswer(inv -> {
            Boleta b = inv.getArgument(0);
            b.setId(100L);
            return b;
        });

        CompraRequest req = new CompraRequest(
                "Av. Pedro de Valdivia 481",
                "Tarjeta de Crédito",
                List.of(new ItemCompraRequest(1L, 3))
        );

        BoletaResponse res = boletaService.crearCompra("pedro@gmail.com", req);

        assertNotNull(res);
        assertEquals(3990 * 3, res.total());
        assertEquals(EstadoBoleta.PAGADA, res.estado());
        verify(productoRestClient).descontarStock(req.items());
    }

    @Test
    void crearCompra_conStockInsuficiente_lanzaConflictException409() {
        when(productoRestClient.descontarStock(any()))
                .thenThrow(new ConflictException("Stock insuficiente para el producto Collar Rojo"));

        CompraRequest req = new CompraRequest(
                "Av. Pedro de Valdivia 481",
                "Tarjeta de Crédito",
                List.of(new ItemCompraRequest(1L, 99))
        );

        assertThrows(ConflictException.class, () -> boletaService.crearCompra("pedro@gmail.com", req));
        verify(boletaRepository, never()).save(any());
    }

    @Test
    void crearCompra_cuandoMsProductosNoResponde_lanzaServiceUnavailableException503() {
        when(productoRestClient.descontarStock(any()))
                .thenThrow(new ServiceUnavailableException("El servicio de productos (ms-productos) no está disponible (503)"));

        CompraRequest req = new CompraRequest(
                "Av. Pedro de Valdivia 481",
                "Tarjeta de Crédito",
                List.of(new ItemCompraRequest(1L, 1))
        );

        assertThrows(ServiceUnavailableException.class, () -> boletaService.crearCompra("pedro@gmail.com", req));
        verify(boletaRepository, never()).save(any());
    }

    @Test
    void crearCompra_siFallaGuardadoEnBaseDeDatos_ejecutaCompensacionReponerStock() {
        ProductoRemotoDto prodRemoto = new ProductoRemotoDto(
                1L, "PET001", "Collar Rojo", "Desc", "Perros",
                5000, 3990, 3990, true, 7, 5, false, "url",
                1L, "Collares", "#ff6b9d"
        );

        when(productoRestClient.descontarStock(any())).thenReturn(List.of(prodRemoto));
        when(boletaRepository.count()).thenReturn(2L);
        when(boletaRepository.save(any(Boleta.class))).thenThrow(new RuntimeException("Fallo simulado de BD"));

        CompraRequest req = new CompraRequest(
                "Av. Pedro de Valdivia 481",
                "Tarjeta de Crédito",
                List.of(new ItemCompraRequest(1L, 2))
        );

        assertThrows(RuntimeException.class, () -> boletaService.crearCompra("pedro@gmail.com", req));
        verify(productoRestClient).reponerStock(req.items());
    }

    @Test
    void cambiarEstado_aAnulada_reponeStockDeProductosViaRestClient() {
        Boleta boleta = new Boleta();
        boleta.setId(10L);
        boleta.setNumeroBoleta("BOL-0010");
        boleta.setClienteNombre("Pedro");
        boleta.setClienteCorreo("pedro@gmail.com");
        boleta.setEstado(EstadoBoleta.PAGADA);
        boleta.setSubtotal(10000);
        boleta.setTotal(10000);
        boleta.agregarDetalle(new DetalleBoleta(1L, "PET001", "Collar Rojo", "url", 2, 5000));

        when(boletaRepository.findById(10L)).thenReturn(Optional.of(boleta));
        when(boletaRepository.save(any(Boleta.class))).thenAnswer(inv -> inv.getArgument(0));

        BoletaResponse res = boletaService.cambiarEstado(10L, EstadoBoleta.ANULADA);

        assertEquals(EstadoBoleta.ANULADA, res.estado());
        verify(productoRestClient).reponerStock(any());
    }
}
