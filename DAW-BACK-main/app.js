const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./config/db");
require('dotenv').config();


const userRoutes = require("./routes/userPirataRoutes");
const tripulacaoRoutes = require("./routes/userTripulacaoRoutes"); 
const navioRoutes = require("./routes/navioRoutes");
const statsRoutes = require("./routes/statsRoutes");

const swaggerUI = require("swagger-ui-express");
const swaggerDocument = require("./swagger/swagger.json");


connectDB();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.use("/piratas", userRoutes);      
app.use("/tripulacoes", tripulacaoRoutes); 
app.use("/navios", navioRoutes);
app.use("/stats", statsRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Servidor rodando: http://localhost:${PORT}/api-docs`);
});