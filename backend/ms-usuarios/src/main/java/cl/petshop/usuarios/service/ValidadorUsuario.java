package cl.petshop.usuarios.service;

import cl.petshop.usuarios.exception.BadRequestException;
import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

@Component
public class ValidadorUsuario {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");

    public void validarCorreo(String correo) {
        if (correo == null || correo.isBlank()) {
            throw new BadRequestException("El correo electrónico es obligatorio");
        }
        if (!EMAIL_PATTERN.matcher(correo.trim()).matches()) {
            throw new BadRequestException("El formato del correo electrónico no es válido");
        }
    }

    public void validarPassword(String password) {
        if (password == null || password.trim().length() < 6) {
            throw new BadRequestException("La contraseña debe tener al menos 6 caracteres");
        }
    }

    public void validarNombre(String nombre) {
        if (nombre == null || nombre.trim().length() < 2) {
            throw new BadRequestException("El nombre debe tener al menos 2 caracteres");
        }
    }

    public String validarYNormalizarRutObligatorio(String rut) {
        if (rut == null || rut.isBlank()) {
            throw new BadRequestException("El RUN chileno es obligatorio");
        }
        if (!validarRutChileno(rut)) {
            throw new BadRequestException("El RUN chileno ingresado no es válido (dígito verificador incorrecto)");
        }
        String limpio = rut.replace(".", "").replace("-", "").trim().toUpperCase();
        String cuerpo = limpio.substring(0, limpio.length() - 1);
        char dv = limpio.charAt(limpio.length() - 1);
        return cuerpo + "-" + dv;
    }

    public boolean validarRutChileno(String rut) {
        if (rut == null || rut.isBlank()) {
            return false;
        }
        String limpio = rut.replace(".", "").replace("-", "").trim().toUpperCase();
        if (limpio.length() < 8 || limpio.length() > 9) {
            return false;
        }
        String cuerpo = limpio.substring(0, limpio.length() - 1);
        char dv = limpio.charAt(limpio.length() - 1);

        if (!cuerpo.matches("\\d+")) {
            return false;
        }

        int suma = 0;
        int multiplicador = 2;
        for (int i = cuerpo.length() - 1; i >= 0; i--) {
            suma += Character.getNumericValue(cuerpo.charAt(i)) * multiplicador;
            multiplicador = (multiplicador == 7) ? 2 : multiplicador + 1;
        }
        int resto = 11 - (suma % 11);
        char dvEsperado;
        if (resto == 11) {
            dvEsperado = '0';
        } else if (resto == 10) {
            dvEsperado = 'K';
        } else {
            dvEsperado = (char) ('0' + resto);
        }
        return dv == dvEsperado;
    }
}
