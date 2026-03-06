const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const autoRoutes = require("./routes/auto");
const multerRoutes = require("./config/multer"); 

app.use("/vehiculo", autoRoutes);
app.use("/vehiculo", multerRoutes); 

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});