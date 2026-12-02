package cl.petshop.usuarios.service;

import cl.petshop.usuarios.dto.PerfilRequest;
import cl.petshop.usuarios.dto.UsuarioRequest;
import cl.petshop.usuarios.dto.UsuarioResponse;
import cl.petshop.usuarios.exception.ConflictException;
import cl.petshop.usuarios.model.Rol;
import cl.petshop.usuarios.model.Usuario;
import cl.petshop.usuarios.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UsuarioServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    private UsuarioService usuarioService;

    @BeforeEach
    void setUp() {
        usuarioService = new UsuarioService(usuarioRepository, passwordEncoder, new ValidadorUsuario());
    }

    @Test
    void listarTodos_retornaListaDeUsuarios() {
        Usuario u = new Usuario("Admin", "Duoc", "admin@duoc.cl", "hash", "11111111-1", Rol.ADMIN);
        u.setId(1L);
        when(usuarioRepository.findAllByOrderByIdAsc()).thenReturn(List.of(u));

        List<UsuarioResponse> lista = usuarioService.listarTodos();
        assertEquals(1, lista.size());
        assertEquals("admin@duoc.cl", lista.get(0).correo());
    }

    @Test
    void crear_conCorreoYRunNuevos_creaUsuarioConRolAsignado() {
        when(usuarioRepository.existsByCorreoIgnoreCase("vendedor2@duoc.cl")).thenReturn(false);
        when(usuarioRepository.existsByRutIgnoreCase("22222222-2")).thenReturn(false);
        when(passwordEncoder.encode("vend123")).thenReturn("hash123");
        when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> {
            Usuario saved = inv.getArgument(0);
            saved.setId(5L);
            return saved;
        });

        UsuarioRequest req = new UsuarioRequest("Carlos", "Ventas", "vendedor2@duoc.cl", "vend123", "22.222.222-2", null, null, Rol.VENDEDOR, true);
        UsuarioResponse res = usuarioService.crear(req);

        assertEquals(5L, res.id());
        assertEquals(Rol.VENDEDOR, res.rol());
        assertEquals("22222222-2", res.rut());
    }

    @Test
    void crear_conCorreoExistente_lanzaConflictException() {
        when(usuarioRepository.existsByCorreoIgnoreCase("admin@duoc.cl")).thenReturn(true);
        UsuarioRequest req = new UsuarioRequest("Admin", "Dos", "admin@duoc.cl", "admin123", "11.111.111-1", null, null, Rol.ADMIN, true);
        assertThrows(ConflictException.class, () -> usuarioService.crear(req));
    }

    @Test
    void actualizarPerfil_modificaDatosPersonales() {
        Usuario u = new Usuario("Pedro", "Cliente", "pedro@gmail.com", "hash", "12345678-5", Rol.CLIENTE);
        u.setId(3L);

        when(usuarioRepository.findByCorreoIgnoreCase("pedro@gmail.com")).thenReturn(Optional.of(u));
        when(usuarioRepository.findByRutIgnoreCase("12345678-5")).thenReturn(Optional.of(u));
        when(usuarioRepository.save(any(Usuario.class))).thenAnswer(inv -> inv.getArgument(0));

        PerfilRequest req = new PerfilRequest("Pedro Pablo", "González", "12.345.678-5", "+56999999", "Nueva Dirección 123", null);
        UsuarioResponse res = usuarioService.actualizarPerfil("pedro@gmail.com", req);

        assertEquals("Pedro Pablo", res.nombre());
        assertEquals("González", res.apellido());
        assertEquals("Nueva Dirección 123", res.direccion());
    }

    @Test
    void eliminar_cuandoAdminIntentaEliminarseASiMismo_lanzaConflictException409() {
        Usuario admin = new Usuario("Felipe", "Admin", "admin@duoc.cl", "hash", "11111111-1", Rol.ADMIN);
        admin.setId(1L);

        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(admin));

        assertThrows(ConflictException.class, () -> usuarioService.eliminar(1L, "admin@duoc.cl"));
        verify(usuarioRepository, never()).delete(any());
    }
}
