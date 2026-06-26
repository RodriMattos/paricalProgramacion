const logger = (req, res, next) => {
    const fecha = new Date();

    console.log("Fecha:", fecha.toLocaleDateString());
    console.log("Hora:", fecha.toLocaleTimeString());
    console.log("Método:", req.method);
    console.log("Ruta:", req.url);
    console.log("------------------------");

    next();
};

module.exports = logger;