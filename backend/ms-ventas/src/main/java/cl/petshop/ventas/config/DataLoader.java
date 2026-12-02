package cl.petshop.ventas.config;

import cl.petshop.ventas.model.Boleta;
import cl.petshop.ventas.model.DetalleBoleta;
import cl.petshop.ventas.model.EstadoBoleta;
import cl.petshop.ventas.repository.BoletaRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataLoader.class);

    private final BoletaRepository boletaRepository;
    private final String baseUrl;

    public DataLoader(
            BoletaRepository boletaRepository,
            @Value("${app.base-url:http://localhost:8080}") String baseUrl
    ) {
        this.boletaRepository = boletaRepository;
        this.baseUrl = baseUrl;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (boletaRepository.count() > 0) {
            log.info("🐾 [ms-ventas] Base de datos petshop_ventas ya inicializada.");
            return;
        }

        log.info("🐾 [ms-ventas] Inicializando boletas históricas semilla...");
        String imgPath = baseUrl + "/img/productos/";

        Boleta b1 = new Boleta();
        b1.setNumeroBoleta("BOL-0001-HF01");
        b1.setFecha(LocalDateTime.now().minusDays(2));
        b1.setUsuarioId(3L);
        b1.setClienteNombre("Pedro Cliente");
        b1.setClienteCorreo("pedro@gmail.com");
        b1.setDireccionEnvio("Av. Pedro de Valdivia 481, Providencia");
        b1.setMetodoPago("Tarjeta de Crédito");
        b1.setEstado(EstadoBoleta.ENTREGADA);
        b1.agregarDetalle(new DetalleBoleta(1L, "PET001", "Collar Rojo Ajustable Huellas", imgPath + "PET001.png", 2, 3990));
        b1.agregarDetalle(new DetalleBoleta(2L, "PET002", "Placa Hueso Acero Inoxidable", imgPath + "PET002.png", 1, 3000));
        int sub1 = b1.getDetalles().stream().mapToInt(DetalleBoleta::getSubtotal).sum();
        b1.setSubtotal(sub1);
        b1.setTotal(sub1);

        Boleta b2 = new Boleta();
        b2.setNumeroBoleta("BOL-0002-HF02");
        b2.setFecha(LocalDateTime.now().minusDays(1));
        b2.setUsuarioId(3L);
        b2.setClienteNombre("Pedro Cliente");
        b2.setClienteCorreo("pedro@gmail.com");
        b2.setDireccionEnvio("San Joaquín 567, Santiago");
        b2.setMetodoPago("Débito Redcompra");
        b2.setEstado(EstadoBoleta.PAGADA);
        b2.agregarDetalle(new DetalleBoleta(3L, "PET003", "Cama Suave Acolchada Premium", imgPath + "PET003.png", 1, 12500));
        b2.agregarDetalle(new DetalleBoleta(4L, "PET004", "Pelota Goma Dental Resistente", imgPath + "PET004.png", 1, 4000));
        int sub2 = b2.getDetalles().stream().mapToInt(DetalleBoleta::getSubtotal).sum();
        b2.setSubtotal(sub2);
        b2.setTotal(sub2);

        boletaRepository.saveAll(List.of(b1, b2));
        log.info("🐾 [ms-ventas] 2 boletas semilla cargadas exitosamente.");
    }
}
