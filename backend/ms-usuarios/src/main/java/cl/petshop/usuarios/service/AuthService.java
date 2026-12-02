package cl.petshop.usuarios.service;

import cl.petshop.usuarios.dto.*;
import cl.petshop.usuarios.exception.ConflictException;
import cl.petshop.usuarios.exception.UnauthorizedException;
import cl.petshop.usuarios.model.Rol;
import cl.petshop.usuarios.model.Usuario;
import cl.petshop.usuarios.repository.UsuarioRepository;
import cl.petshop.usuarios.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final ValidadorUsuario validadorUsuario;

    public AuthService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            ValidadorUsuario validadorUsuario
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.validadorUsuario = validadorUsuario;
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        validadorUsuario.validarCorreo(request.correo());
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(request.correo().trim())
                .orElseThrow(() -> new UnauthorizedException("Credenciales inválidas: correo o contraseña incorrectos"));

        if (!usuario.isActivo()) {
            throw new UnauthorizedException("La cuenta de usuario se encuentra desactivada");
        }

        if (!passwordEncoder.matches(request.password(), usuario.getPassword())) {
            throw new UnauthorizedException("Credenciales inválidas: correo o contraseña incorrectos");
        }

        return construirAuthResponse(usuario);
    }

    @Transactional
    public AuthResponse registro(RegistroRequest request) {
        validadorUsuario.validarNombre(request.nombre());
        validadorUsuario.validarCorreo(request.correo());
        validadorUsuario.validarPassword(request.password());
        String rutNormalizado = validadorUsuario.validarYNormalizarRutObligatorio(request.rut());

        String correoLimpio = request.correo().trim().toLowerCase();
        if (usuarioRepository.existsByCorreoIgnoreCase(correoLimpio)) {
            throw new ConflictException("Ya existe un usuario registrado con el correo: " + correoLimpio);
        }
        if (usuarioRepository.existsByRutIgnoreCase(rutNormalizado)) {
            throw new ConflictException("Ya existe un usuario registrado con el RUN: " + rutNormalizado);
        }

        Usuario nuevo = new Usuario();
        nuevo.setNombre(request.nombre().trim());
        nuevo.setApellido(request.apellido() != null ? request.apellido().trim() : "");
        nuevo.setCorreo(correoLimpio);
        nuevo.setPassword(passwordEncoder.encode(request.password()));
        nuevo.setRut(rutNormalizado);
        nuevo.setTelefono(request.telefono() != null ? request.telefono().trim() : null);
        nuevo.setDireccion(request.direccion() != null ? request.direccion().trim() : null);
        nuevo.setRol(Rol.CLIENTE); // Registro público forzado a CLIENTE
        nuevo.setActivo(true);

        Usuario guardado = usuarioRepository.save(nuevo);
        return construirAuthResponse(guardado);
    }

    @Transactional(readOnly = true)
    public AuthResponse refresh(RefreshRequest request) {
        String refreshToken = request.refreshToken();
        if (refreshToken == null || !jwtService.esRefreshTokenValido(refreshToken)) {
            throw new UnauthorizedException("Refresh token inválido, expirado o de tipo incorrecto");
        }

        String correo = jwtService.extraerCorreo(refreshToken);
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new UnauthorizedException("Usuario asociado al token no existe"));

        if (!usuario.isActivo()) {
            throw new UnauthorizedException("La cuenta de usuario se encuentra desactivada");
        }

        return construirAuthResponse(usuario);
    }

    @Transactional(readOnly = true)
    public UsuarioResponse obtenerUsuarioAutenticado(String correo) {
        if (correo == null || correo.isBlank()) {
            throw new UnauthorizedException("No hay sesión autenticada activa");
        }
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new UnauthorizedException("Usuario autenticado no encontrado"));
        if (!usuario.isActivo()) {
            throw new UnauthorizedException("La cuenta de usuario se encuentra desactivada");
        }
        return UsuarioResponse.fromEntity(usuario);
    }

    private AuthResponse construirAuthResponse(Usuario usuario) {
        String accessToken = jwtService.generarAccessToken(usuario);
        String refreshToken = jwtService.generarRefreshToken(usuario);
        return new AuthResponse(
                accessToken,
                refreshToken,
                jwtService.getAccessExpirationMs(),
                UsuarioResponse.fromEntity(usuario)
        );
    }
}
