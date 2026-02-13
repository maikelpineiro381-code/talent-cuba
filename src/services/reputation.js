const db = require('../config/database');

const reputation = {
    // Basado en el modelo de "Mutual Shaping" del informe
    updateJSS: (freelancerId, publicRating, privateRating) => {
        // El feedback privado pesa más (60%) que el público (40%)
        const feedbackWeight = (publicRating * 0.4) + (privateRating * 0.6);
        
        db.get(`SELECT jss_score FROM users WHERE id = ?`, [freelancerId], (err, row) => {
            if (row) {
                // Cálculo de media móvil simple para el JSS
                const newJSS = (row.jss_score * 0.9) + (feedbackWeight * 20 * 0.1); 
                // Multiplicamos por 20 porque el rating es sobre 5 y JSS sobre 100
                
                db.run(`UPDATE users SET jss_score = ? WHERE id = ?`, [newJSS.toFixed(2), freelancerId]);
                console.log(`📈 JSS actualizado para freelancer ${freelancerId}: ${newJSS.toFixed(2)}%`);
            }
        });
    }
};

module.exports = reputation;
