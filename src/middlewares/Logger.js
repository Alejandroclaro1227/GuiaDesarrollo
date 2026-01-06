/**
 * ============================================================================
 * MIDDLEWARE DE LOGGING
 * ============================================================================
 * 
 * Este middleware registra todas las peticiones HTTP que llegan al servidor.
 * 
 * INFORMACIÓN REGISTRADA:
 * - Método HTTP (GET, POST, PUT, DELETE, etc.)
 * - URL de la petición
 * - Código de estado de la respuesta
 * - Tiempo de procesamiento (duración)
 * - IP del cliente
 * - User-Agent del cliente
 * - Timestamp de la petición
 * 
 * COLORES:
 * - Verde: Respuestas exitosas (2xx)
 * - Cyan: Redirecciones (3xx)
 * - Amarillo: Errores del cliente (4xx)
 * - Rojo: Errores del servidor (5xx)
 * 
 * ============================================================================
 */

function Logger(req, res, next) {
    // Registrar el tiempo de inicio para calcular la duración
    const inicio = Date.now();
    
    // Capturar información del request
    const { method, url, ip } = req;
    const userAgent = req.get('user-agent') || 'desconocido';
    
    // Cuando la respuesta termine, registrar la información
    res.on('finish', () => {
        const duracion = Date.now() - inicio;
        const { statusCode } = res;
        
        // Colorear según el código de estado HTTP
        // Códigos ANSI para colores en terminal
        const color = statusCode >= 500 ? '\x1b[31m' : // Rojo para errores 5xx
                      statusCode >= 400 ? '\x1b[33m' : // Amarillo para errores 4xx
                      statusCode >= 300 ? '\x1b[36m' : // Cyan para redirects 3xx
                      '\x1b[32m'; // Verde para éxito 2xx
        const reset = '\x1b[0m'; // Resetear color
        
        // Timestamp en formato ISO
        const timestamp = new Date().toISOString();
        
        // Log formateado con colores
        console.log(
            `${color}[${timestamp}] ${method} ${url} - ${statusCode} - ${duracion}ms${reset}` +
            `\n  IP: ${ip} | User-Agent: ${userAgent}`
        );
    });
    
    // Manejar errores en la respuesta
    res.on('error', (error) => {
        console.error(`❌ Error en respuesta: ${error.message}`);
    });
    
    // Continuar al siguiente middleware
    next();
}

module.exports = Logger;