package cl.petshop.productos.config;

import cl.petshop.productos.model.Categoria;
import cl.petshop.productos.model.Producto;
import cl.petshop.productos.repository.CategoriaRepository;
import cl.petshop.productos.repository.ProductoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataLoader.class);

    private final CategoriaRepository categoriaRepository;
    private final ProductoRepository productoRepository;
    private final String baseUrl;

    public DataLoader(
            CategoriaRepository categoriaRepository,
            ProductoRepository productoRepository,
            @Value("${app.base-url:http://localhost:8080}") String baseUrl
    ) {
        this.categoriaRepository = categoriaRepository;
        this.productoRepository = productoRepository;
        this.baseUrl = baseUrl;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (categoriaRepository.count() > 0 || productoRepository.count() > 0) {
            log.info("🐾 [ms-productos] Base de datos petshop_productos ya inicializada.");
            return;
        }

        log.info("🐾 [ms-productos] Inicializando 5 categorías y 12 productos semilla...");

        Categoria catCollares = categoriaRepository.save(new Categoria(
                "Collares y Correas",
                "Collares ajustables, arneses ergonómicos y correas de paseo seguras para perros y gatos.",
                "#ff6b9d",
                "🦮"
        ));
        Categoria catIdentificacion = categoriaRepository.save(new Categoria(
                "Accesorios e Identificación",
                "Placas grabadas en acero inoxidable, bandanas y accesorios reflectantes para mascotas.",
                "#457b9d",
                "🏷️"
        ));
        Categoria catCamas = categoriaRepository.save(new Categoria(
                "Camas y Descanso",
                "Camas acolchadas ortopédicas, mantas térmicas y cojines ultra suaves de descanso.",
                "#9b5de5",
                "🛏️"
        ));
        Categoria catJuguetes = categoriaRepository.save(new Categoria(
                "Juguetes y Recreación",
                "Pelotas de goma natural, mordedores interactivos y rascadores para entretenimiento diario.",
                "#f77f00",
                "🎾"
        ));
        Categoria catComederos = categoriaRepository.save(new Categoria(
                "Comederos y Platos",
                "Platos dobles de acero inoxidable, bebederos automáticos y dispensadores antideslizantes.",
                "#2a9d8f",
                "🥣"
        ));

        String imgPath = baseUrl + "/img/productos/";

        Producto p1 = new Producto("PET001", "Collar Rojo Ajustable Huellas",
                "Un hermoso collar rojo para perro y gato, fabricado en nylon reforzado con hebilla de seguridad que se adapta según su tamaño.",
                "Perros y Gatos", 5000, 3990, 18, 5, imgPath + "PET001.png", catCollares);

        Producto p2 = new Producto("PET002", "Placa Hueso Acero Inoxidable",
                "Placa de identificación metálica en forma de hueso, de acero inoxidable hipoalergénico resistente al agua y oxidación.",
                "Perros y Gatos", 3000, null, 25, 5, imgPath + "PET002.png", catIdentificacion);

        Producto p3 = new Producto("PET003", "Cama Suave Acolchada Premium",
                "Cama acolchada circular de felpa térmica para perros y gatos, con base antideslizante y funda lavable.",
                "Perros y Gatos", 15000, 12500, 10, 4, imgPath + "PET003.png", catCamas);

        Producto p4 = new Producto("PET004", "Pelota Goma Dental Resistente",
                "Pelota maciza de caucho natural no tóxico para morder, limpia los dientes y masajea las encías durante el juego.",
                "Perros", 4000, null, 30, 6, imgPath + "PET004.png", catJuguetes);

        Producto p5 = new Producto("PET005", "Plato Acero Doble Antideslizante",
                "Plato doble desmontable de acero inoxidable quirúrgico para comida y agua con base de silicona antiderrames.",
                "Perros y Gatos", 7000, 5990, 4, 5, imgPath + "PET005.png", catComederos);

        Producto p6 = new Producto("PET006", "Correa Retráctil Paseo Seguro 5m",
                "Correa extensible de 5 metros con freno ergonómico de bloqueo rápido y cinta reflectante nocturna.",
                "Perros", 12000, 9990, 14, 4, imgPath + "PET006.png", catCollares);

        Producto p7 = new Producto("PET007", "Cama Ortopédica Memory Foam XL",
                "Colchón viscoelástico de alta densidad diseñado para cuidar las articulaciones de mascotas adultas o de raza grande.",
                "Perros", 28000, 23990, 3, 5, imgPath + "PET007.png", catCamas);

        Producto p8 = new Producto("PET008", "Juguete Cuerda Nudo Mordedor",
                "Cuerda trenzada 100% algodón orgánico ideal para juegos de tira y afloja y fortalecimiento mandibular.",
                "Perros", 4500, null, 20, 5, imgPath + "PET008.png", catJuguetes);

        Producto p9 = new Producto("PET009", "Comedero Lento Anti-Ansiedad",
                "Plato con laberinto interno que prolonga el tiempo de alimentación y previene problemas digestivos y torsión gástrica.",
                "Perros y Gatos", 8500, 6990, 12, 4, imgPath + "PET009.png", catComederos);

        Producto p10 = new Producto("PET010", "Placa QR Inteligente Huellas",
                "Medalla de identificación con código QR escaneable que muestra el perfil médico y teléfono del tutor al instante.",
                "Perros y Gatos", 6500, null, 2, 5, imgPath + "PET010.png", catIdentificacion);

        Producto p11 = new Producto("PET011", "Iglú Térmico Felino Suave",
                "Cueva acogedora de terciopelo con cojín reversible extraíble, perfecta para gatos que buscan refugio cálido.",
                "Gatos", 18500, 15990, 8, 3, imgPath + "PET011.png", catCamas);

        Producto p12 = new Producto("PET012", "Set Ratones y Plumas Catnip",
                "Pack interactivo de 3 juguetes rellenos con hierba gatera natural para estimular el instinto cazador felino.",
                "Gatos", 5500, null, 4, 5, imgPath + "PET012.png", catJuguetes);

        productoRepository.saveAll(List.of(p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12));
        log.info("🐾 [ms-productos] 5 categorías y 12 productos cargados exitosamente.");
    }
}
