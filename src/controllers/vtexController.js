const axios = require('axios');

const VTEX_MOCK_PAYLOAD = {
    _notice: "Modo Privacidad: Mostrando payload simulado de VTEX. Las credenciales de entorno no están disponibles en este servidor.",
    orderId: "DEMO-2024-001",
    status: "payment-approved",
    creationDate: "2024-01-15T10:30:00Z",
    clientProfileData: {
        email: "recruiter@portfolio.dev",
        firstName: "Demo",
        lastName: "User"
    },
    items: [
        { id: "SKU-001", name: "Producto Demo A", quantity: 2, price: 4990 },
        { id: "SKU-002", name: "Producto Demo B", quantity: 1, price: 9990 }
    ],
    totals: [
        { id: "Items", name: "Items Total", value: 19970 },
        { id: "Shipping", name: "Shipping", value: 1500 }
    ],
    value: 21470
};

/**
 * Obtener un pedido de VTEX.
 * 
 * Estrategia de Fallback implementada: 
 * Si el servidor carece de credenciales reales de VTEX en sus variables de entorno
 * (por ejemplo, al ser descargado y probado por un reclutador), en lugar de arrojar 
 * un Error 500, se retorna un payload simulado con estructura idéntica a la real.
 * Esto evita exponer llaves privadas y permite probar la API sin fricción.
 */
const getPedido = async (req, res) => {
    const { VTEX_APP_KEY, VTEX_APP_TOKEN, VTEX_ACCOUNT_NAME } = process.env;

    // Graceful Degradation: Sin llaves, enviamos el mock para evitar que la aplicación falle
    if (!VTEX_APP_KEY || !VTEX_APP_TOKEN || !VTEX_ACCOUNT_NAME) {
        return res.json({ status: "OK (DEMO)", data: { ...VTEX_MOCK_PAYLOAD, orderId: req.params.id } });
    }

    // Flujo normal de Producción
    try {
        const url = `https://${VTEX_ACCOUNT_NAME}.vtexcommercestable.com.br/api/oms/pvt/orders/${req.params.id}`;
        const response = await axios.get(url, {
            headers: {
                'X-VTEX-API-AppKey': VTEX_APP_KEY,
                'X-VTEX-API-AppToken': VTEX_APP_TOKEN,
                'Accept': 'application/json'
            }
        });
        res.json({ status: "OK", data: response.data });
    } catch (error) {
        console.error('[VTEX] Error al obtener pedido:', error.message);
        res.status(500).json({ status: "ERROR", message: 'Error de conector VTEX' });
    }
};

module.exports = { getPedido };
