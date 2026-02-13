const axios = require('axios');
require('dotenv').config();

const QVAPAY_URL = 'https://qvapay.com/api/v1';

const qvapay = {
    // Generar factura de pago (Escrow)
    createInvoice: async (amount, description, remoteId) => {
        try {
            const response = await axios.get(`${QVAPAY_URL}/create_invoice`, {
                params: {
                    app_key: process.env.QVAPAY_APP_KEY,
                    app_secret: process.env.QVAPAY_APP_SECRET,
                    amount: amount,
                    description: description,
                    remote_id: remoteId,
                    signed: 1
                }
            });
            return response.data; // Devuelve la URL de pago y el UUID
        } catch (error) {
            console.error("❌ Error en QvaPay Service:", error.response?.data || error.message);
            throw error;
        }
    },

    // Verificar estado de una transacción
    verifyTransaction: async (uuid) => {
        try {
            const response = await axios.get(`${QVAPAY_URL}/transaction/${uuid}`, {
                params: {
                    app_key: process.env.QVAPAY_APP_KEY,
                    app_secret: process.env.QVAPAY_APP_SECRET
                }
            });
            return response.data;
        } catch (error) {
            return null;
        }
    }
};

module.exports = qvapay;
