package cl.petshop.usuarios.controller;

import cl.petshop.usuarios.dto.PerfilRequest;
import cl.petshop.usuarios.dto.UsuarioResponse;
import cl.petshop.usuarios.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/perfil")
@Tag(name = "3. Perfil", description = "Consulta y edición del perfil del usuario autenticado")
public class PerfilController {

    private final UsuarioService usuarioService;

    public PerfilController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    @Operation(summary = "Obtener datos del perfil actual")
    public ResponseEntity<UsuarioResponse> obtenerPerfil(Authentication authentication) {
        return ResponseEntity.ok(usuarioService.obtenerPorCorreo(authentication.getName()));
    }

    @PutMapping
    @Operation(summary = "Actualizar datos del perfil actual")
    public ResponseEntity<UsuarioResponse> actualizarPerfil(
            Authentication authentication,
            @Valid @RequestBody PerfilRequest request
    ) {
        return ResponseEntity.ok(usuarioService.actualizarPerfil(authentication.getName(), request));
    }
}
