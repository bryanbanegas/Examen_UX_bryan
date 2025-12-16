const express=require("express");
const router = express.Router();
const impuestoController = require("../controllers/impuestoController");

router.get("/getImpuestos", impuestoController.getImpuestos);
router.post("/agregarImpuesto", impuestoController.agregarImpuesto);
router.put("/pagar/:id", impuestoController.pagar);

module.exports = router;