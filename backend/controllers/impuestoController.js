const Impuesto = require("../models/impuesto");

exports.getImpuestos = async(request, response) => {
    try{
        const impuestos=await Impuesto.findAll();
        response.status(201).json(impuestos);
    }catch(error){
        response.status(500).json({error: error.message});
    }
}

exports.agregarImpuesto = async(request, response) => {
    try{
        const {
            razon,
            cantidad
        } = request.body;

        if(!razon||!cantidad){
            return response.status(404).json("Bad Request");
        }
        
        await Impuesto.create({
            razon,
            cantidad
        });

    }catch(error){
        response.status(500).json({error: error.message});
    }
}

exports.pagar = async(request, response) => {
    try{
        const { id } = request.params;
        if(!id){
            return response.status(404).json("Bad Request");
        }

        const impuestoAPagar = await Impuesto.findByPk(id);
        if(!impuestoAPagar){
            return response.status(400).json("Impuesto no encontrado.");
        }

        await impuestoAPagar.update({
            pagado: true
        });

        response.status(200).json("Impuesto pagado con exito");
    }catch(error){
        response.status(500).json({error: error.message});
    }
}