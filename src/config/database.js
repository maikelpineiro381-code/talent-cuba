// Mock de base de datos para despliegue en Netlify
module.exports = {
    run: (query, params, callback) => { 
        console.log("Simulando DB:", query);
        if (callback) callback(null);
    },
    get: (query, params, callback) => {
        console.log("Simulando DB Get:", query);
        if (callback) callback(null, {});
    }
};
