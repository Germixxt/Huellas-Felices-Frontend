package cl.petshop.ventas.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey secretKey;

    public JwtService(@Value("${app.jwt.secret}") String secret) {
        String paddedSecret = secret.length() >= 32 ? secret : (secret + "01234567890123456789012345678901");
        this.secretKey = Keys.hmacShaKeyFor(paddedSecret.getBytes(StandardCharsets.UTF_8));
    }

    public String extraerCorreo(String token) {
        return extraerClaims(token).getSubject();
    }

    public Long extraerUsuarioId(String token) {
        Object id = extraerClaims(token).get("id");
        if (id instanceof Number n) {
            return n.longValue();
        }
        return null;
    }

    public String extraerNombre(String token) {
        Object nombre = extraerClaims(token).get("nombre");
        return nombre != null ? nombre.toString() : "";
    }

    public String extraerRol(String token) {
        Object rol = extraerClaims(token).get("rol");
        return rol != null ? rol.toString() : "CLIENTE";
    }

    public String extraerTipo(String token) {
        Object tipo = extraerClaims(token).get("tipo");
        return tipo != null ? tipo.toString() : "ACCESS";
    }

    public boolean esAccessTokenValido(String token) {
        try {
            Claims claims = extraerClaims(token);
            return claims.getExpiration().after(new Date()) && "ACCESS".equalsIgnoreCase(extraerTipo(token));
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    private Claims extraerClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
