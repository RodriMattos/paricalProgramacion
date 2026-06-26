const db = require("../database/conexion");


const getProductos = (req, res) => {
    res.json(db.productos);
};


const getProductoById = (req, res) => {
    const producto = db.productos.find(
        p => p.id === parseInt(req.params.id)
    );

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.json(producto);
};


const createProducto = (req, res) => {
    const { nombre, categoria, precio, stock } = req.body;


    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({ mensaje: "Nombre obligatorio" });
    }

    if (!categoria || categoria.trim() === "") {
        return res.status(400).json({ mensaje: "Categoria obligatoria" });
    }

    if (precio === undefined || precio <= 0) {
        return res.status(400).json({ mensaje: "Precio debe ser mayor a 0" });
    }

    if (stock === undefined || stock < 0) {
        return res.status(400).json({ mensaje: "Stock no puede ser negativo" });
    }

    const nuevo = {
        id: db.getId(),
        nombre,
        categoria,
        precio,
        stock
    };

    db.productos.push(nuevo);

    res.status(201).json(nuevo);
};


const updateProducto = (req, res) => {
    const producto = db.productos.find(
        p => p.id === parseInt(req.params.id)
    );

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    const { nombre, categoria, precio, stock } = req.body;

    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({ mensaje: "Nombre obligatorio" });
    }

    if (!categoria || categoria.trim() === "") {
        return res.status(400).json({ mensaje: "Categoria obligatoria" });
    }

    if (precio === undefined || precio <= 0) {
        return res.status(400).json({ mensaje: "Precio debe ser mayor a 0" });
    }

    if (stock === undefined || stock < 0) {
        return res.status(400).json({ mensaje: "Stock no puede ser negativo" });
    }

    producto.nombre = nombre;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.stock = stock;

    res.json(producto);
};

const deleteProducto = (req, res) => {
    const existe = db.productos.find(
        p => p.id === parseInt(req.params.id)
    );

    if (!existe) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    db.productos = db.productos.filter(
        p => p.id !== parseInt(req.params.id)
    );

    res.json({ mensaje: "Producto eliminado" });
};

module.exports = {
    getProductos,
    getProductoById,
    createProducto,
    updateProducto,
    deleteProducto
};