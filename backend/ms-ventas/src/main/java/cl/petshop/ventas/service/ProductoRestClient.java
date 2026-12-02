package cl.petshop.ventas.service;

import cl.petshop.ventas.dto.ItemCompraRequest;
import cl.petshop.ventas.dto.ProductoRemotoDto;
import cl.petshop.ventas.exception.BadRequestException;
import cl.petshop.ventas.exception.ConflictException;
import cl.petshop.ventas.exception.ResourceNotFoundException;
import cl.petshop.ventas.exception.ServiceUnavailableException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;

@Component
public class ProductoRestClient {

    private final RestClient restClient;
    private final String internalApiKey;

    public ProductoRestClient(
            @Value("${app.ms-productos.url:http://localhost:8082}") String msProductosUrl,
            @Value("${app.internal.key:PetShopInternalKey2026}") String internalApiKey
    ) {
        this.restClient = RestClient.builder()
                .baseUrl(msProductosUrl)
                .build();
        this.internalApiKey = internalApiKey;
    }

    public List<ProductoRemotoDto> listarProductos() {
        try {
            List<ProductoRemotoDto> lista = restClient.get()
                    .uri("/api/v1/productos")
                    .retrieve()
                    .body(new ParameterizedTypeReference<>() {});
            return lista != null ? lista : List.of();
        } catch (ResourceAccessException ex) {
            throw new ServiceUnavailableException("No se pudo conectar con ms-productos: servicio apagado o inaccesible");
        } catch (RestClientException ex) {
            throw new ServiceUnavailableException("Error de comunicación con ms-productos: " + ex.getMessage());
        }
    }

    public List<ProductoRemotoDto> descontarStock(List<ItemCompraRequest> items) {
        try {
            List<ProductoRemotoDto> respuesta = restClient.post()
                    .uri("/api/v1/productos/stock/descontar")
                    .header("X-Internal-Key", internalApiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("items", items))
                    .retrieve()
                    .body(new ParameterizedTypeReference<>() {});
            return respuesta != null ? respuesta : List.of();
        } catch (HttpClientErrorException ex) {
            if (ex.getStatusCode() == HttpStatus.CONFLICT) {
                throw new ConflictException(extraerMensaje(ex, "Stock insuficiente en ms-productos para completar la compra"));
            }
            if (ex.getStatusCode() == HttpStatus.NOT_FOUND) {
                throw new ResourceNotFoundException(extraerMensaje(ex, "Uno de los productos solicitados no existe en ms-productos"));
            }
            throw new BadRequestException(extraerMensaje(ex, "Datos inválidos al solicitar descuento de stock"));
        } catch (ResourceAccessException ex) {
            throw new ServiceUnavailableException("El servicio de productos (ms-productos) no está disponible (503)");
        } catch (RestClientException ex) {
            throw new ServiceUnavailableException("Fallo en comunicación con ms-productos: " + ex.getMessage());
        }
    }

    public void reponerStock(List<ItemCompraRequest> items) {
        if (items == null || items.isEmpty()) return;
        try {
            restClient.post()
                    .uri("/api/v1/productos/stock/reponer")
                    .header("X-Internal-Key", internalApiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("items", items))
                    .retrieve()
                    .toBodilessEntity();
        } catch (ResourceAccessException ex) {
            throw new ServiceUnavailableException("El servicio de productos (ms-productos) no está disponible para reponer stock (503)");
        } catch (RestClientException ex) {
            throw new ServiceUnavailableException("Fallo al reponer stock en ms-productos: " + ex.getMessage());
        }
    }

    private String extraerMensaje(HttpClientErrorException ex, String fallback) {
        String body = ex.getResponseBodyAsString();
        if (body != null && body.contains("\"message\"")) {
            int idx = body.indexOf("\"message\"");
            int start = body.indexOf('"', idx + 9);
            int end = body.indexOf('"', start + 1);
            if (start > 0 && end > start) {
                return body.substring(start + 1, end);
            }
        }
        return fallback;
    }
}
