// src/controllers/paymentController.js (FIXED)
const processedKeys = new Set(); 

const processPayment = async (req, res) => {
    const { userId, amount, idempotencyKey } = req.body;

    // Si la llave ya existe, rechaza el proceso.
    if (processedKeys.has(idempotencyKey)) {
        return res.status(409).json({ error: "Transacción duplicada detectada." });
    }

    processedKeys.add(idempotencyKey);
    return res.status(201).json({ userId, amount, status: 'SUCCESS' });
};