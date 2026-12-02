package cl.petshop.usuarios.service;

import cl.petshop.usuarios.exception.BadRequestException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ValidadorUsuarioTest {

    private ValidadorUsuario validador;

    @BeforeEach
    void setUp() {
        validador = new ValidadorUsuario();
    }

    @Test
    void validarCorreo_conCorreoValido_noLanzaExcepcion() {
        assertDoesNotThrow(() -> validador.validarCorreo("admin@duoc.cl"));
        assertDoesNotThrow(() -> validador.validarCorreo("pedro@gmail.com"));
    }

    @Test
    void validarCorreo_conCorreoInvalidoOVacio_lanzaBadRequest() {
        assertThrows(BadRequestException.class, () -> validador.validarCorreo(""));
        assertThrows(BadRequestException.class, () -> validador.validarCorreo(null));
        assertThrows(BadRequestException.class, () -> validador.validarCorreo("correo-invalido"));
    }

    @Test
    void validarPassword_conLongitudCorrecta_noLanzaExcepcion() {
        assertDoesNotThrow(() -> validador.validarPassword("admin123"));
    }

    @Test
    void validarPassword_conLongitudMenorASeis_lanzaBadRequest() {
        assertThrows(BadRequestException.class, () -> validador.validarPassword("12345"));
        assertThrows(BadRequestException.class, () -> validador.validarPassword(null));
    }

    @Test
    void validarNombre_conNombreValidoEInvalido() {
        assertDoesNotThrow(() -> validador.validarNombre("Felipe"));
        assertThrows(BadRequestException.class, () -> validador.validarNombre("A"));
        assertThrows(BadRequestException.class, () -> validador.validarNombre(""));
    }

    @Test
    void validarRutChileno_verificaDigitoVerificadorCorrectamente() {
        assertTrue(validador.validarRutChileno("11.111.111-1"));
        assertTrue(validador.validarRutChileno("12345678-5"));
        assertFalse(validador.validarRutChileno(""));
        assertFalse(validador.validarRutChileno("11.111.111-9"));
        assertEquals("11111111-1", validador.validarYNormalizarRutObligatorio("11.111.111-1"));
        assertThrows(BadRequestException.class, () -> validador.validarYNormalizarRutObligatorio("11.111.111-9"));
    }
}
