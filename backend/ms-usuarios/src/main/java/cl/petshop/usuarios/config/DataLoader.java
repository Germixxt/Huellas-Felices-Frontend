package cl.petshop.usuarios.config;

import cl.petshop.usuarios.model.Rol;
import cl.petshop.usuarios.model.Usuario;
import cl.petshop.usuarios.repository.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataLoader.class);

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public DataLoader(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (usuarioRepository.count() > 0) {
            log.info("🐾 [ms-usuarios] Base de datos petshop_usuarios ya inicializada.");
            return;
        }

        log.info("🐾 [ms-usuarios] Cargando usuarios semilla con RUN chileno válido...");

        // RUNs chilenos matemáticamente válidos en módulo 11:
        // 11111111-1, 22222222-2, 12345678-5
        Usuario admin = new Usuario(
                "Felipe",
                "Administrador",
                "admin@duoc.cl",
                passwordEncoder.encode("admin123"),
                "11111111-1",
                Rol.ADMIN
        );
        admin.setTelefono("+56 9 1831733");
        admin.setDireccion("San Joaquín 567, Santiago");

        Usuario vendedora = new Usuario(
                "Camila",
                "Vendedora",
                "camila@duoc.cl",
                passwordEncoder.encode("camila123"),
                "22222222-2",
                Rol.VENDEDOR
        );
        vendedora.setTelefono("+56 9 87654321");
        vendedora.setDireccion("Walker Martínez 678, La Florida");

        Usuario cliente = new Usuario(
                "Pedro",
                "Cliente",
                "pedro@gmail.com",
                passwordEncoder.encode("pedro123"),
                "12345678-5",
                Rol.CLIENTE
        );
        cliente.setTelefono("+56 9 11223344");
        cliente.setDireccion("Av. Pedro de Valdivia 481, Providencia");

        usuarioRepository.saveAll(List.of(admin, vendedora, cliente));
        log.info("🐾 [ms-usuarios] 3 usuarios cargados exitosamente.");
    }
}
