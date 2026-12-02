package cl.petshop.usuarios.service;

import cl.petshop.usuarios.dto.PerfilRequest;
import cl.petshop.usuarios.dto.UsuarioRequest;
import cl.petshop.usuarios.dto.UsuarioResponse;
import cl.petshop.usuarios.exception.ConflictException;
import cl.petshop.usuarios.exception.ResourceNotFoundException;
import cl.petshop.usuarios.model.Usuario;
import cl.petshop.usuarios.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final ValidadorUsuario validadorUsuario;

    public UsuarioService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            ValidadorUsuario validadorUsuario
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.validadorUsuario = validadorUsuario;
    }

    @Transactional(readOnly = true)
    public List<UsuarioResponse> listarTodos() {
        return usuarioRepository.findAllByOrderByIdAsc()
                .stream()
                .map(UsuarioResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public UsuarioResponse obtenerPorId(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id));
        return UsuarioResponse.fromEntity(usuario);
    }

    @Transactional(readOnly = true)
    public UsuarioResponse obtenerPorCorreo(String correo) {
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con correo: " + correo));
        return UsuarioResponse.fromEntity(usuario);
    }

    @Transactional
    public UsuarioResponse crear(UsuarioRequest request) {
        validadorUsuario.validarNombre(request.nombre());
        validadorUsuario.validarCorreo(request.correo());
        String rutNormalizado = validadorUsuario.validarYNormalizarRutObligatorio(request.rut());

        String password = (request.password() != null && !request.password().isBlank())
                ? request.password() : "petshop123";
        validadorUsuario.validarPassword(password);

        String correoLimpio = request.correo().trim().toLowerCase();
        if (usuarioRepository.existsByCorreoIgnoreCase(correoLimpio)) {
            throw new ConflictException("Ya existe un usuario con el correo: " + correoLimpio);
        }
        if (usuarioRepository.existsByRutIgnoreCase(rutNormalizado)) {
            throw new ConflictException("Ya existe un usuario con el RUN: " + rutNormalizado);
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.nombre().trim());
        usuario.setApellido(request.apellido() != null ? request.apellido().trim() : "");
        usuario.setCorreo(correoLimpio);
        usuario.setPassword(passwordEncoder.encode(password));
        usuario.setRut(rutNormalizado);
        usuario.setTelefono(request.telefono());
        usuario.setDireccion(request.direccion());
        usuario.setRol(request.rol());
        usuario.setActivo(request.activo() == null || request.activo());

        return UsuarioResponse.fromEntity(usuarioRepository.save(usuario));
    }

    @Transactional
    public UsuarioResponse actualizar(Long id, UsuarioRequest request) {
        validadorUsuario.validarNombre(request.nombre());
        validadorUsuario.validarCorreo(request.correo());
        String rutNormalizado = validadorUsuario.validarYNormalizarRutObligatorio(request.rut());

        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id));

        String correoLimpio = request.correo().trim().toLowerCase();
        usuarioRepository.findByCorreoIgnoreCase(correoLimpio).ifPresent(existente -> {
            if (!existente.getId().equals(id)) {
                throw new ConflictException("Ya existe otro usuario con el correo: " + correoLimpio);
            }
        });

        usuarioRepository.findByRutIgnoreCase(rutNormalizado).ifPresent(existente -> {
            if (!existente.getId().equals(id)) {
                throw new ConflictException("Ya existe otro usuario con el RUN: " + rutNormalizado);
            }
        });

        usuario.setNombre(request.nombre().trim());
        usuario.setApellido(request.apellido() != null ? request.apellido().trim() : "");
        usuario.setCorreo(correoLimpio);
        if (request.password() != null && !request.password().isBlank()) {
            validadorUsuario.validarPassword(request.password());
            usuario.setPassword(passwordEncoder.encode(request.password()));
        }
        usuario.setRut(rutNormalizado);
        usuario.setTelefono(request.telefono());
        usuario.setDireccion(request.direccion());
        usuario.setRol(request.rol());
        if (request.activo() != null) {
            usuario.setActivo(request.activo());
        }

        return UsuarioResponse.fromEntity(usuarioRepository.save(usuario));
    }

    @Transactional
    public UsuarioResponse actualizarPerfil(String correo, PerfilRequest request) {
        validadorUsuario.validarNombre(request.nombre());

        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + correo));

        usuario.setNombre(request.nombre().trim());
        usuario.setApellido(request.apellido() != null ? request.apellido().trim() : "");
        if (request.rut() != null && !request.rut().isBlank()) {
            String rutNormalizado = validadorUsuario.validarYNormalizarRutObligatorio(request.rut());
            usuarioRepository.findByRutIgnoreCase(rutNormalizado).ifPresent(existente -> {
                if (!existente.getId().equals(usuario.getId())) {
                    throw new ConflictException("Ya existe otro usuario con el RUN: " + rutNormalizado);
                }
            });
            usuario.setRut(rutNormalizado);
        }
        usuario.setTelefono(request.telefono());
        usuario.setDireccion(request.direccion());

        if (request.password() != null && !request.password().isBlank()) {
            validadorUsuario.validarPassword(request.password());
            usuario.setPassword(passwordEncoder.encode(request.password()));
        }

        return UsuarioResponse.fromEntity(usuarioRepository.save(usuario));
    }

    @Transactional
    public void eliminar(Long id, String correoAdminAutenticado) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id));

        if (correoAdminAutenticado != null && usuario.getCorreo().equalsIgnoreCase(correoAdminAutenticado.trim())) {
            throw new ConflictException("Un administrador no puede eliminar su propia cuenta en sesión");
        }

        usuarioRepository.delete(usuario);
    }
}
