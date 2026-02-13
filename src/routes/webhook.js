const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Endpoint que recibirá la señal de QvaPay
router.post('/qvapay', (req, res) => {
    // remote_id es el contract_id que enviamos al crear la factura
    const { remote_id, status, uuid } = req.body;

    console.log(`🔔 Notificación recibida para Contrato: ${remote_id}, Estado: ${status}`);

    if (status === 'paid') {
        // 1. Actualizar el contrato a 'escrow_funded' (Fondo en garantía)
        const query = `UPDATE contracts SET status = 'escrow_funded' WHERE id = ?`;
        
        db.run(query, [remote_id], function(err) {
            if (err) {
                console.error("❌ Error al actualizar contrato:", err.message);
                return res.status(500).send("Error interno");
            }
            
            console.log(`✅ Contrato ${remote_id} financiado con éxito vía QvaPay (Transacción: ${uuid})`);
            
            // Aquí podrías disparar la lógica de JSS o notificar al freelancer
            res.status(200).send("Webhook procesado");
        });
    } else {
        res.status(200).send("Estado no procesable");
    }
});

module.exports = router;
