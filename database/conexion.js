let productos = [
    {
        id: 1,
        nombre: "Mouse",
        categoria: "Perifericos",
        precio: 20,
        stock: 5
    },
    {
        id: 2,
        nombre: "Teclado",
        categoria: "Perifericos",
        precio: 50,
        stock: 10
    },
    {
        id: 3,
        nombre: "Monitor",
        categoria: "Pantallas",
        precio: 200,
        stock: 3
    },
    {
        id: 4,
        nombre: "USB",
        categoria: "Almacenamiento",
        precio: 10,
        stock: 20
    }
];

let nextId = 5;

const getId = () => nextId++;

module.exports = {
    productos,
    getId
};