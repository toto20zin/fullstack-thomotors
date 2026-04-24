require('dotenv').config();
const express = require('express');
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
const routes = require('./src/routes/carros.routes'); 
app.use("/carros", routes); 


app.get("/", (req, res) => {
    res.send("API funcionando 🚗");
}); 
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
