package cl.petshop.productos.service;

import cl.petshop.productos.dto.CategoriaRequest;
import cl.petshop.productos.dto.CategoriaResponse;
import cl.petshop.productos.exception.ConflictException;
import cl.petshop.productos.exception.ResourceNotFoundException;
import cl.petshop.productos.model.Categoria;
import cl.petshop.productos.repository.CategoriaRepository;
import cl.petshop.productos.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final ProductoRepository productoRepository;

    public CategoriaService(CategoriaRepository categoriaRepository, ProductoRepository productoRepository) {
        this.categoriaRepository = categoriaRepository;
        this.productoRepository = productoRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoriaResponse> listarTodas() {
        return categoriaRepository.findAllByOrderByIdAsc()
                .stream()
                .map(CategoriaResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse obtenerPorId(Long id) {
        Categoria categoria = buscarEntidadPorId(id);
        return CategoriaResponse.fromEntity(categoria);
    }

    @Transactional(readOnly = true)
    public Categoria buscarEntidadPorId(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));
    }

    @Transactional
    public CategoriaResponse crear(CategoriaRequest request) {
        String nombreLimpio = request.nombre().trim();
        if (categoriaRepository.existsByNombreIgnoreCase(nombreLimpio)) {
            throw new ConflictException("Ya existe una categoría con el nombre: " + nombreLimpio);
        }

        Categoria categoria = new Categoria();
        categoria.setNombre(nombreLimpio);
        categoria.setDescripcion(request.descripcion() != null ? request.descripcion().trim() : "");
        categoria.setColor(request.color() != null && !request.color().isBlank() ? request.color().trim() : "#ff6b9d");
        categoria.setIcono(request.icono() != null && !request.icono().isBlank() ? request.icono().trim() : "🐾");

        return CategoriaResponse.fromEntity(categoriaRepository.save(categoria));
    }

    @Transactional
    public CategoriaResponse actualizar(Long id, CategoriaRequest request) {
        Categoria categoria = buscarEntidadPorId(id);
        String nombreLimpio = request.nombre().trim();

        categoriaRepository.findByNombreIgnoreCase(nombreLimpio).ifPresent(existente -> {
            if (!existente.getId().equals(id)) {
                throw new ConflictException("Ya existe otra categoría con el nombre: " + nombreLimpio);
            }
        });

        categoria.setNombre(nombreLimpio);
        categoria.setDescripcion(request.descripcion() != null ? request.descripcion().trim() : "");
        if (request.color() != null && !request.color().isBlank()) {
            categoria.setColor(request.color().trim());
        }
        if (request.icono() != null && !request.icono().isBlank()) {
            categoria.setIcono(request.icono().trim());
        }

        return CategoriaResponse.fromEntity(categoriaRepository.save(categoria));
    }

    @Transactional
    public void eliminar(Long id) {
        Categoria categoria = buscarEntidadPorId(id);
        if (!productoRepository.findByCategoriaIdOrderByIdAsc(id).isEmpty()) {
            throw new ConflictException("No se puede eliminar la categoría porque tiene productos asociados");
        }
        categoriaRepository.delete(categoria);
    }
}
