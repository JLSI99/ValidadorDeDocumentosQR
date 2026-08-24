const express = require('express');
const pool = require('./db');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/api/validar/:id', async (req, res) => {
    const idDocumento = req.params.id;
    
    try {
        const result = await pool.query(
            'SELECT * FROM documentos WHERE id_documento = $1', 
            [idDocumento]
        );

        if (result.rows.length > 0) {
            res.json({ success: true, data: result.rows[0] });
        } else {
            res.json({ success: false, message: 'Documento no encontrado en la base de datos.' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Error del servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});