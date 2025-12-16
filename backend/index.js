const express=require("express");
const sequelize = require("./config/database");
const app=express();
const impuestoRoute = require("./routes/impuestoRoutes");

app.use(express.json());
app.use("/api/impuesto", impuestoRoute)

app.get("/", (request, response) =>{
    response.send("La API funciona.");
})

const PORT = 3001;
sequelize.authenticate().then(() => {
    console.log("Conectando a la DB con sequelize.");
    return sequelize.sync({alter: true})
});
app.listen(PORT, () => {
    console.log("Backend en http://localhost::3001");
})
app.set()