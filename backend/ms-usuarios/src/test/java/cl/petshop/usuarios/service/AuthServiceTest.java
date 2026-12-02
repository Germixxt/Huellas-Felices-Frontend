package cl.petshop.usuarios.service;

import cl.petshop.usuarios.dto.AuthResponse;
import cl.petshop.usuarios.dto.LoginRequest;
import cl.petshop.usuarios.dto.RefreshRequest;
import cl.petshop.usuarios.dto.RegistroRequest;
import cl.petshop.usuarios.exception.ConflictException;
import cl.petshop.usuarios.exception.UnauthorizedException;
import cl.petshop.usuarios.model.Rol;
import cl.petshop.usuarios.model.Usuario;
import cl.petshop.usuarios.repository.UsuarioRepository;
import cl.petshop.usuarios.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(usuarioRepository, passwordEncoder, jwtService, new ValidadorUsuario());
    }

    @Test
    void login_conCredencialesValidas_retornaTokensYUsuario() {
        Usuario u = new Usuario("Felipe", "Admin", "admin@duoc.cl", "hashedPass", "11111111-1", Rol.ADMIN);
        u.setId(1L);

        when(usuarioRepository.findByCorreoIgnoreCase("admin@duoc.cl")).thenReturn(Optional.of(u));
        when(passwordEncoder.matches("admin123", "hashedPass")).thenReturn(true);
        when(jwtService.generarAccessToken(u)).thenReturn("access-jwt");
        when(jwtService.generarRefreshToken(u)).thenReturn("refresh-jwt");
        when(jwtService.getAccessExpirationMs()).thenReturn(900000L);

        AuthResponse res = authService.login(new LoginRequest("admin@duoc.cl", "admin123"));

        assertNotNull(res);
        assertEquals("access-jwt", res.accessToken());
        assertEquals("refresh-jwt", res.refreshToken());
        assertEquals("admin@duoc.cl", res.usuario().correo());
        assertEquals(Rol.ADMIN, res.usuario().rol());
    }

    @Test
    void login_conPasswordIncorrecto_lanzaUnauthorizedException() {
        Usuario u = new Usuario("Felipe", "Admin", "admin@duoc.cl", "hashedPass", "11111111-1", Rol.ADMIN);
        when(usuarioRepository.findByCorreoIgnoreCase("admin@duoc.cl")).thenReturn(Optional.of(u));
        when(passwordEncoder.matches("wrongpass", "hashedPass")).thenReturn(false);

        assertThrows(UnauthorizedException.class, () ->
                authService.login(new LoginRequest("admin@duoc.cl", "wrongpass")));
    }

    @Test
    void registro_conCorreoYRunNuevos_creaUsuarioConRolCliente() {
        when(usuarioRepository.existsByCorreoIgnoreCase("nuevo@gmail.com")).thenReturn(false);
        when(usuarioRepository.existsByRutIgnoreCase("11111111-1")).thenReturn(false);
        when(passwordEncoder.encode("clave123")).thenReturn("encoded123");
        when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> {
            Usuario saved = inv.getArgument(0);
            saved.setId(10L);
            return saved;
        });
        when(jwtService.generarAccessToken(any())).thenReturn("acc-token");
        when(jwtService.generarRefreshToken(any())).thenReturn("ref-token");

        RegistroRequest req = new RegistroRequest("Nuevo", "Cliente", "nuevo@gmail.com", "clave123", "11.111.111-1", "+5691234", "Santiago");
        AuthResponse res = authService.registro(req);

        assertNotNull(res);
        assertEquals(Rol.CLIENTE, res.usuario().rol());
        assertEquals("nuevo@gmail.com", res.usuario().correo());
        assertEquals("11111111-1", res.usuario().rut());
        verify(usuarioRepository).save(any(Usuario.class));
    }

    @Test
    void registro_conCorreoDuplicado_lanzaConflictException() {
        when(usuarioRepository.existsByCorreoIgnoreCase("admin@duoc.cl")).thenReturn(true);

        RegistroRequest req = new RegistroRequest("Admin", "Dup", "admin@duoc.cl", "admin123", "11.111.111-1", null, null);
        assertThrows(ConflictException.class, () -> authService.registro(req));
    }

    @Test
    void refresh_conTokenValido_emiteNuevosTokens() {
        Usuario u = new Usuario("Pedro", "Cliente", "pedro@gmail.com", "hash", "12345678-5", Rol.CLIENTE);
        u.setId(3L);

        when(jwtService.esRefreshTokenValido("valid-refresh")).thenReturn(true);
        when(jwtService.extraerCorreo("valid-refresh")).thenReturn("pedro@gmail.com");
        when(usuarioRepository.findByCorreoIgnoreCase("pedro@gmail.com")).thenReturn(Optional.of(u));
        when(jwtService.generarAccessToken(u)).thenReturn("new-access");
        when(jwtService.generarRefreshToken(u)).thenReturn("new-refresh");

        AuthResponse res = authService.refresh(new RefreshRequest("valid-refresh"));
        assertEquals("new-access", res.accessToken());
    }

    @Test
    void refresh_conAccessTokenEnVezDeRefreshToken_lanzaUnauthorizedException401() {
        when(jwtService.esRefreshTokenValido("access-token-invalido-para-refresh")).thenReturn(false);

        assertThrows(UnauthorizedException.class, () ->
                authService.refresh(new RefreshRequest("access-token-invalido-para-refresh")));
    }
}
