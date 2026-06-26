require("dotenv").config();

const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const productosRoutes = require("./routes/productosRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.use(logger);


app.use("/productos", productosRoutes);

app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
});