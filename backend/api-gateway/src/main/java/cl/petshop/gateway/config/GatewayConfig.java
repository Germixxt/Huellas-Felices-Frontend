package cl.petshop.gateway.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;
import org.springframework.web.servlet.function.RouterFunction;
import org.springframework.web.servlet.function.ServerResponse;

import java.util.Arrays;
import java.util.List;

import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.removeRequestHeader;
import static org.springframework.cloud.gateway.server.mvc.handler.GatewayRouterFunctions.route;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.web.servlet.function.RequestPredicates.path;

@Configuration
public class GatewayConfig {

    private final String msUsuariosUrl;
    private final String msProductosUrl;
    private final String msVentasUrl;
    private final String corsOrigenes;

    public GatewayConfig(
            @Value("${app.ms-usuarios.url:http://localhost:8081}") String msUsuariosUrl,
            @Value("${app.ms-productos.url:http://localhost:8082}") String msProductosUrl,
            @Value("${app.ms-ventas.url:http://localhost:8083}") String msVentasUrl,
            @Value("${app.cors.origenes:http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001,http://localhost:3002}") String corsOrigenes
    ) {
        this.msUsuariosUrl = msUsuariosUrl;
        this.msProductosUrl = msProductosUrl;
        this.msVentasUrl = msVentasUrl;
        this.corsOrigenes = corsOrigenes;
    }

    @Bean
    public RouterFunction<ServerResponse> usuariosRoutes() {
        return route("ms-usuarios")
                .route(path("/api/v1/auth/**").or(path("/api/v1/perfil/**")).or(path("/api/v1/usuarios/**")), http(msUsuariosUrl))
                .before(removeRequestHeader(HttpHeaders.ORIGIN))
                .build();
    }

    @Bean
    public RouterFunction<ServerResponse> productosRoutes() {
        return route("ms-productos")
                .route(path("/api/v1/productos/**").or(path("/api/v1/categorias/**")).or(path("/img/**")), http(msProductosUrl))
                .before(removeRequestHeader(HttpHeaders.ORIGIN))
                .build();
    }

    @Bean
    public RouterFunction<ServerResponse> ventasRoutes() {
        return route("ms-ventas")
                .route(path("/api/v1/boletas/**").or(path("/api/v1/reportes/**")), http(msVentasUrl))
                .before(removeRequestHeader(HttpHeaders.ORIGIN))
                .build();
    }

    @Bean
    public FilterRegistrationBean<CorsFilter> corsFilterRegistration() {
        CorsConfiguration config = new CorsConfiguration();
        List<String> origenes = Arrays.stream(corsOrigenes.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
        config.setAllowedOrigins(origenes);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept", "Origin", "X-Requested-With", "X-Internal-Key"));
        config.setExposedHeaders(List.of("Authorization"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        FilterRegistrationBean<CorsFilter> bean = new FilterRegistrationBean<>(new CorsFilter(source));
        bean.setOrder(Ordered.HIGHEST_PRECEDENCE);
        return bean;
    }
}
