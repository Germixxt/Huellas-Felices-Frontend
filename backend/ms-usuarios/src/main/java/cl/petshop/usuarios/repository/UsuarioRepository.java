package cl.petshop.usuarios.repository;

import cl.petshop.usuarios.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByCorreoIgnoreCase(String correo);
    boolean existsByCorreoIgnoreCase(String correo);
    Optional<Usuario> findByRutIgnoreCase(String rut);
    boolean existsByRutIgnoreCase(String rut);
    List<Usuario> findAllByOrderByIdAsc();
}
