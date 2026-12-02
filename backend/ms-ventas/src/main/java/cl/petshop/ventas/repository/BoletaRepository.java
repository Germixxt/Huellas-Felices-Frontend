package cl.petshop.ventas.repository;

import cl.petshop.ventas.model.Boleta;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BoletaRepository extends JpaRepository<Boleta, Long> {
    List<Boleta> findAllByOrderByFechaDescIdDesc();
    List<Boleta> findByUsuarioIdOrderByFechaDescIdDesc(Long usuarioId);
    List<Boleta> findByClienteCorreoIgnoreCaseOrderByFechaDescIdDesc(String correo);
}
