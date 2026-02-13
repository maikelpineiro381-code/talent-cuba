const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

const userRoutes = require('./routes/users');
const paymentRoutes = require('./routes/payments');
const webhookRoutes = require('./routes/webhooks'); // 👈 Nueva línea

app.use('/api/users', userRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/webhook', webhookRoutes); // 👈 Nueva línea

app.get('/', (req, res) => {
    res.send('🚀 Upwork-Lite API funcionando con Webhooks');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor en puerto ${PORT}`);
});
