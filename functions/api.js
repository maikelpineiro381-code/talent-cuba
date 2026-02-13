const express = require('express');
const serverless = require('serverless-http');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Importamos las rutas. Asegúrate de que estos archivos existan en src/
// Si no tienes webhooks aún, comentaremos la línea para que no de error.
try {
    const userRoutes = require('../src/routes/users');
    const paymentRoutes = require('../src/routes/payments');
    // const webhookRoutes = require('../src/routes/webhooks'); // Comentado por si acaso

    app.use('/api/users', userRoutes);
    app.use('/api/payments', paymentRoutes);
} catch (e) {
    console.log("Aviso: Algunas rutas no se cargaron, pero la API iniciará.");
}

app.get('/api/hello', (req, res) => {
    res.json({ message: "API funcionando en Netlify" });
});

module.exports.handler = serverless(app);
