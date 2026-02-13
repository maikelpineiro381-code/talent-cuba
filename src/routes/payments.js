const express = require('express');
const router = express.Router();
const qvapay = require('../services/qvapay');
const db = require('../config/database');

// Crear un contrato y generar link de pago (Escrow)
router.post('/create-contract', async (req, res) => {
    const { client_id, freelancer_id, amount, description } = req.body;

    try {
        // 1. Crear el registro del contrato en la DB
        const query = `INSERT INTO contracts (client_id, freelancer_id, amount, status) VALUES (?, ?, ?, 'pending')`;
        
        db.run(query, [client_id, freelancer_id, amount], async function(err) {
            if (err) return res.status(500).json({ error: err.message });
            
            const contractId = this.lastID;

            // 2. Generar Factura en QvaPay
            const paymentInfo = await qvapay.createInvoice(amount, description, contractId.toString());

            // 3. Guardar el UUID de QvaPay para seguimiento
            db.run(`UPDATE contracts SET qvapay_uuid = ? WHERE id = ?`, [paymentInfo.id, contractId]);

            res.json({
                contract_id: contractId,
                payment_url: paymentInfo.url, // URL para que el cliente pague
                message: "Fideicomiso (Escrow) iniciado. Esperando pago."
            });
        });
    } catch (error) {
        res.status(500).json({ error: "Fallo al conectar con QvaPay" });
    }
});

module.exports = router;
