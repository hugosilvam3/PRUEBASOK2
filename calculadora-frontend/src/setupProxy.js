/**
 * Proxy de desarrollo para evitar CORS al llamar a la API de UNEMI.
 * Usa axios (ya incluido en node_modules) que maneja redirects automáticamente.
 * NOTA: la URL correcta tiene barra final /list_mastery_admission/
 */
module.exports = function (app) {
    // eslint-disable-next-line
    const axios = require("axios");

    app.get("/proxy/unemi/maestrias", async (req, res) => {
        try {
            const response = await axios.get(
                "https://posgrados.unemi.edu.ec/api/1.0/chatbot/list_mastery_admission/",
                {
                    headers: {
                        "Chatbot-Api-Key": "1ER3RVJDavUNyw3Nqe_tablero_2026",
                        Accept: "application/json",
                    },
                    maxRedirects: 5,
                    timeout: 10000,
                }
            );
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.json(response.data);
        } catch (err) {
            console.error("[Proxy UNEMI] Error:", err.message);
            res.status(500).json({ success: false, error: err.message });
        }
    });
};
