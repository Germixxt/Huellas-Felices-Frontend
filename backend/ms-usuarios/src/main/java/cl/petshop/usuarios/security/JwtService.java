package cl.petshop.usuarios.security;

import cl.petshop.usuarios.model.Usuario;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

@Service
public class JwtService {

    private final SecretKey secretKey;
    private final long accessExpirationMs;
    private final long refreshExpirationMs;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.access-expiration-ms:900000}") long accessExpirationMs,
            @Value("${app.jwt.refresh-expiration-ms:604800000}") long refreshExpirationMs
    ) {
        String paddedSecret = secret.length() >= 32 ? secret : (secret + "01234567890123456789012345678901");
        this.secretKey = Keys.hmacShaKeyFor(paddedSecret.getBytes(StandardCharsets.UTF_8));
        this.accessExpirationMs = accessExpirationMs;
        this.refreshExpirationMs = refreshExpirationMs;
    }

    public String generarAccessToken(Usuario usuario) {
        return generarToken(
                usuario.getCorreo(),
                Map.of(
                        "id", usuario.getId() != null ? usuario.getId() : 0L,
                        "nombre", usuario.getNombre() != null ? usuario.getNombre() : "",
                        "rol", usuario.getRol().name(),
                        "tipo", "ACCESS"
                ),
                accessExpirationMs
        );
    }

    public String generarRefreshToken(Usuario usuario) {
        return generarToken(
                usuario.getCorreo(),
                Map.of(
                        "id", usuario.getId() != null ? usuario.getId() : 0L,
                        "nombre", usuario.getNombre() != null ? usuario.getNombre() : "",
                        "rol", usuario.getRol().name(),
                        "tipo", "REFRESH"
                ),
                refreshExpirationMs
        );
    }

    private String generarToken(String subject, Map<String, Object> claims, long expirationMs) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + expirationMs);
        return Jwts.builder()
                .claims(claims)
                .subject(subject)
                .issuedAt(now)
                .expiration(expiry)
                .signWith(secretKey)
                .compact();
    }

    public String extraerCorreo(String token) {
        return extraerClaims(token).getSubject();
    }

    public String extraerRol(String token) {
        Object rol = extraerClaims(token).get("rol");
        return rol != null ? rol.toString() : "CLIENTE";
    }

    public String extraerTipo(String token) {
        Object tipo = extraerClaims(token).get("tipo");
        return tipo != null ? tipo.toString() : "ACCESS";
    }

    public boolean esTokenValido(String token) {
        try {
            Claims claims = extraerClaims(token);
            return claims.getExpiration().after(new Date());
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    public boolean esAccessTokenValido(String token) {
        return esTokenValido(token) && "ACCESS".equalsIgnoreCase(extraerTipo(token));
    }

    public boolean esRefreshTokenValido(String token) {
        return esTokenValido(token) && "REFRESH".equalsIgnoreCase(extraerTipo(token));
    }

    public long getAccessExpirationMs() {
        return accessExpirationMs;
    }

    private Claims extraerClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
