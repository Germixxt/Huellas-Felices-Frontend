package cl.petshop.productos.exception;

import java.time.LocalDateTime;
import java.util.Map;

public record ApiError(
        int status,
        String error,
        String message,
        String path,
        LocalDateTime timestamp,
        Map<String, String> details
) {
    public ApiError(int status, String error, String message, String path) {
        this(status, error, message, path, LocalDateTime.now(), null);
    }

    public ApiError(int status, String error, String message, String path, Map<String, String> details) {
        this(status, error, message, path, LocalDateTime.now(), details);
    }
}
