package cl.petshop.productos.repository;

import cl.petshop.productos.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findAllByOrderByIdAsc();
    List<Producto> findByActivoTrueOrderByIdAsc();
    List<Producto> findByCategoriaIdOrderByIdAsc(Long categoriaId);
    List<Producto> findByCategoriaIdAndActivoTrueOrderByIdAsc(Long categoriaId);
    Optional<Producto> findByCodigoIgnoreCase(String codigo);
    boolean existsByCodigoIgnoreCase(String codigo);

    @Query("SELECT p FROM Producto p WHERE p.activo = true AND p.precioOferta IS NOT NULL AND p.precioOferta > 0 AND p.precioOferta < p.precio ORDER BY p.id ASC")
    List<Producto> findProductosEnOferta();

    @Query("SELECT p FROM Producto p WHERE p.activo = true AND p.stock <= p.stockCritico ORDER BY p.stock ASC, p.id ASC")
    List<Producto> findProductosCriticos();
}
