package cl.petshop.productos.service;

import cl.petshop.productos.dto.ItemStockRequest;
import cl.petshop.productos.dto.OperacionStockRequest;
import cl.petshop.productos.dto.ProductoRequest;
import cl.petshop.productos.dto.ProductoResponse;
import cl.petshop.productos.exception.BadRequestException;
import cl.petshop.productos.exception.ConflictException;
import cl.petshop.productos.exception.ResourceNotFoundException;
import cl.petshop.productos.model.Categoria;
import cl.petshop.productos.model.Producto;
import cl.petshop.productos.repository.CategoriaRepository;
import cl.petshop.productos.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;

    public ProductoService(ProductoRepository productoRepository, CategoriaRepository categoriaRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
    }

    @Transactional(readOnly = true)
    public List<ProductoResponse> listar(Long categoriaId) {
        List<Producto> productos;
        if (categoriaId != null) {
            productos = productoRepository.findByCategoriaIdAndActivoTrueOrderByIdAsc(categoriaId);
        } else {
            productos = productoRepository.findByActivoTrueOrderByIdAsc();
        }
        return productos.stream().map(ProductoResponse::fromEntity).toList();
    }

    @Transactional(readOnly = true)
    public ProductoResponse obtenerPorId(Long id) {
        return ProductoResponse.fromEntity(buscarEntidadPorId(id));
    }

    @Transactional(readOnly = true)
    public Producto buscarEntidadPorId(Long id) {
        return productoRepository.findById(id)
                .filter(Producto::isActivo)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + id));
    }

    @Transactional(readOnly = true)
    public List<ProductoResponse> listarOfertas() {
        return productoRepository.findProductosEnOferta()
                .stream()
                .map(ProductoResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ProductoResponse> listarCriticos() {
        return productoRepository.findProductosCriticos()
                .stream()
                .map(ProductoResponse::fromEntity)
                .toList();
    }

    @Transactional
    public ProductoResponse crear(ProductoRequest request) {
        validarPrecios(request.precio(), request.precioOferta());

        String codigoLimpio = request.codigo().trim().toUpperCase();
        if (productoRepository.existsByCodigoIgnoreCase(codigoLimpio)) {
            throw new ConflictException("Ya existe un producto con el código: " + codigoLimpio);
        }

        Categoria categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + request.categoriaId()));

        Producto producto = new Producto();
        aplicarDatos(producto, request, codigoLimpio, categoria);
        producto.setActivo(true);

        return ProductoResponse.fromEntity(productoRepository.save(producto));
    }

    @Transactional
    public ProductoResponse actualizar(Long id, ProductoRequest request) {
        validarPrecios(request.precio(), request.precioOferta());

        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + id));

        String codigoLimpio = request.codigo().trim().toUpperCase();
        productoRepository.findByCodigoIgnoreCase(codigoLimpio).ifPresent(existente -> {
            if (!existente.getId().equals(id)) {
                throw new ConflictException("Ya existe otro producto con el código: " + codigoLimpio);
            }
        });

        Categoria categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + request.categoriaId()));

        aplicarDatos(producto, request, codigoLimpio, categoria);
        producto.setActivo(true);

        return ProductoResponse.fromEntity(productoRepository.save(producto));
    }

    @Transactional
    public void eliminar(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + id));
        producto.setActivo(false);
        productoRepository.save(producto);
    }

    /**
     * Operación interna transaccional Todo-o-Nada: valida que todos los ítems tengan stock suficiente
     * antes de descontar y retorna la lista de ProductoResponse actualizados con sus precios vigentes.
     */
    @Transactional
    public List<ProductoResponse> descontarStockAtomico(OperacionStockRequest request) {
        List<Producto> porGuardar = new ArrayList<>();

        // Fase 1: Validar existencia y stock suficiente de TODOS los ítems
        for (ItemStockRequest item : request.items()) {
            Producto producto = buscarEntidadPorId(item.productoId());
            if (producto.getStock() < item.cantidad()) {
                throw new ConflictException(
                        "Stock insuficiente para el producto '" + producto.getNombre() +
                                "'. Disponible: " + producto.getStock() + ", solicitado: " + item.cantidad()
                );
            }
            producto.setStock(producto.getStock() - item.cantidad());
            porGuardar.add(producto);
        }

        // Fase 2: Persistir cambios
        return productoRepository.saveAll(porGuardar)
                .stream()
                .map(ProductoResponse::fromEntity)
                .toList();
    }

    /**
     * Operación interna transaccional para reponer stock (en compensación o anulación de boleta).
     */
    @Transactional
    public List<ProductoResponse> reponerStockAtomico(OperacionStockRequest request) {
        List<Producto> porGuardar = new ArrayList<>();

        for (ItemStockRequest item : request.items()) {
            Producto producto = productoRepository.findById(item.productoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + item.productoId()));
            producto.setStock(producto.getStock() + item.cantidad());
            porGuardar.add(producto);
        }

        return productoRepository.saveAll(porGuardar)
                .stream()
                .map(ProductoResponse::fromEntity)
                .toList();
    }

    private void validarPrecios(Integer precio, Integer precioOferta) {
        if (precio == null || precio <= 0) {
            throw new BadRequestException("El precio del producto debe ser mayor a 0");
        }
        if (precioOferta != null && precioOferta > 0 && precioOferta >= precio) {
            throw new BadRequestException("El precio de oferta debe ser menor al precio normal");
        }
    }

    private void aplicarDatos(Producto producto, ProductoRequest request, String codigoLimpio, Categoria categoria) {
        producto.setCodigo(codigoLimpio);
        producto.setNombre(request.nombre().trim());
        producto.setDescripcion(request.descripcion() != null ? request.descripcion().trim() : "");
        producto.setEspecie(request.especie() != null && !request.especie().isBlank() ? request.especie().trim() : "Perros y Gatos");
        producto.setPrecio(request.precio());
        producto.setPrecioOferta((request.precioOferta() != null && request.precioOferta() > 0) ? request.precioOferta() : null);
        producto.setStock(request.stock());
        producto.setStockCritico(request.stockCritico() != null ? request.stockCritico() : 5);
        producto.setImagenUrl(request.imagenUrl() != null && !request.imagenUrl().isBlank()
                ? request.imagenUrl().trim()
                : "http://localhost:8080/img/productos/PET001.png");
        producto.setCategoria(categoria);
    }
}
